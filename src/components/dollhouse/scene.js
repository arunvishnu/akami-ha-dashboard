import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { createKit, u } from './kit'

function texture(base, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const g = canvas.getContext('2d')
  g.fillStyle = base
  g.fillRect(0, 0, 256, 256)
  draw?.(g)
  const t = new THREE.CanvasTexture(canvas)
  t.colorSpace = THREE.SRGBColorSpace
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(0.3, 0.3)
  return t
}

const floorTextures = () => ({
  wood: texture('#b98a5c', (g) => {
    for (let i = 0; i < 8; i++) {
      g.fillStyle = ['#b08055', '#bd8f61', '#a9794f', '#c2956a'][i % 4]; g.fillRect(i * 32, 0, 31, 256)
      g.fillStyle = '#7d5836'; g.fillRect(i * 32, (i * 97) % 256, 31, 2)
    }
  }),
  tile: texture('#cfc6b8', (g) => {
    g.strokeStyle = '#a89f92'; g.lineWidth = 3
    for (let i = 0; i <= 256; i += 64) { g.strokeRect(i, -2, 0, 260); g.strokeRect(-2, i, 260, 0) }
  }),
  concrete: texture('#8d8984'),
})

// Builds one floor inside `container`. Call update() when HA state changes.
export function createDollhouse(container, floor, { onSelect }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate = false // nothing that casts a shadow moves
  renderer.shadowMap.needsUpdate = true
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none'
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x1c1917)
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 500)
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.maxPolarAngle = 1.35

  const hemi = new THREE.HemisphereLight(0xfff1dc, 0x55463a, 1)
  const sun = new THREE.DirectionalLight(0xffe4c0, 1.4)
  sun.position.set(-14, 28, 16)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.0005
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20 })
  scene.add(hemi, sun)

  const kit = createKit(scene, floor.origin)
  const { X, Z, mat, add, box, wall } = kit
  const textures = floorTextures()

  const rooms = floor.rooms.map((config) => {
    const xs = config.shape.map((p) => p[0]), ys = config.shape.map((p) => p[1])
    const min = [Math.min(...xs), Math.min(...ys)], max = [Math.max(...xs), Math.max(...ys)]
    const size = Math.max(u(max[0] - min[0]), u(max[1] - min[1]))
    const center = new THREE.Vector3(X((min[0] + max[0]) / 2), 0, Z((min[1] + max[1]) / 2))
    const map = textures[config.floor || 'wood']
    const shape = new THREE.Shape(config.shape.map(([x, y]) => new THREE.Vector2(X(x), -Z(y))))
    const floorMesh = add(new THREE.ShapeGeometry(shape),
      mat(0xffffff, { map, emissiveMap: map, emissive: 0xffa347, emissiveIntensity: 0, roughness: 0.8 }), 0, 0, 0)
    floorMesh.rotation.x = -Math.PI / 2
    floorMesh.castShadow = false
    floorMesh.userData.id = config.id

    let lamp, shade
    if (config.lamp) {
      const [x, y] = config.lamp
      box(x - 2, y - 2, x + 2, y + 2, 1.1, 0x3a332c)
      shade = add(new THREE.CylinderGeometry(0.22, 0.34, 0.4, 16),
        mat(0xf1e2c4, { emissive: 0xffb45a, emissiveIntensity: 0 }), X(x), 1.3, Z(y))
      shade.castShadow = false
      lamp = new THREE.PointLight(0xffb060, 0, size * 1.1, 1.2)
      lamp.position.set(X(x), 2, Z(y)).lerp(center.clone().setY(2), 0.5)
      scene.add(lamp)
    }

    let label
    if (config.label) {
      label = document.createElement('button')
      label.className = 'dollhouse-label'
      label.onclick = () => onSelect(config.id)
      container.appendChild(label)
    }
    return { ...config, center, size, floorMesh, lamp, shade, el: label }
  })

  floor.walls.split(';').forEach((s) => wall(s.split(',').map(Number)))
  floor.windows.forEach((w) => kit.window(w))
  floor.furnish(kit)

  let selected = null
  let goal = null
  let dirty = true

  const home = () => {
    const bounds = new THREE.Box3()
    rooms.forEach((r) => r.shape.forEach(([x, y]) => bounds.expandByPoint(new THREE.Vector3(X(x), 0, Z(y)))))
    return { target: bounds.getCenter(new THREE.Vector3()), distance: bounds.getSize(new THREE.Vector3()).x * 1.5 }
  }

  const focus = (id, instant = false) => {
    const room = rooms.find((r) => r.id === id)
    const { target, distance } = room ? { target: room.center.clone(), distance: room.size * 2.4 + 6 } : home()
    const offset = new THREE.Vector3(-0.25, 0.95, 0.85).normalize().multiplyScalar(distance * Math.max(1, 1.3 / camera.aspect))
    goal = { target, position: target.clone().add(offset) }
    if (instant) {
      camera.position.copy(goal.position)
      controls.target.copy(goal.target)
      goal = null
    }
    dirty = true
  }

  // status: { [roomId]: { lit, level (0-1), text } }
  const update = ({ status, selectedId, night }) => {
    hemi.intensity = night ? 1 : 1.2
    sun.intensity = night ? 0.55 : 1.4
    sun.color.set(night ? 0x9db4e8 : 0xffe4c0)
    rooms.forEach((r) => {
      const { lit = false, level = 0, text = '' } = status[r.id] || {}
      const k = lit ? level : 0
      r.floorMesh.material.color.set(lit ? 0xffffff : selectedId === r.id ? 0xc4b4a0 : 0x948a81)
      r.floorMesh.material.emissiveIntensity = k * 0.6
      if (r.shade) r.shade.material.emissiveIntensity = k * 2
      if (r.lamp) r.lamp.intensity = k * r.size * 0.8
      if (r.el) {
        r.el.textContent = text ? `${r.label}  ${text}` : r.label
        r.el.classList.toggle('lit', lit)
      }
    })
    if (selectedId !== selected) {
      selected = selectedId
      focus(selectedId)
    }
    dirty = true
  }

  const raycaster = new THREE.Raycaster()
  let down = null
  renderer.domElement.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY]; goal = null })
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return
    const rect = renderer.domElement.getBoundingClientRect()
    raycaster.setFromCamera(new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      1 - ((e.clientY - rect.top) / rect.height) * 2,
    ), camera)
    const hit = raycaster.intersectObjects(rooms.map((r) => r.floorMesh))[0]
    onSelect(hit ? hit.object.userData.id : null)
  })

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    focus(selected, true)
  }
  const observer = new ResizeObserver(resize)
  observer.observe(container)
  resize()

  const projected = new THREE.Vector3()
  renderer.setAnimationLoop(() => {
    if (goal) {
      camera.position.lerp(goal.position, 0.12)
      controls.target.lerp(goal.target, 0.12)
      if (camera.position.distanceTo(goal.position) < 0.05) goal = null
      dirty = true
    }
    // only draw when something changed, to spare wall tablets
    if (!controls.update() && !dirty) return
    dirty = false
    renderer.render(scene, camera)
    for (const r of rooms) {
      if (!r.el) continue
      projected.copy(r.center).setY(0.8).project(camera)
      r.el.style.left = `${((projected.x + 1) / 2) * container.clientWidth}px`
      r.el.style.top = `${((1 - projected.y) / 2) * container.clientHeight}px`
    }
  })

  const dispose = () => {
    renderer.setAnimationLoop(null)
    observer.disconnect()
    controls.dispose()
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
    Object.values(textures).forEach((t) => t.dispose())
    renderer.dispose()
    renderer.forceContextLoss()
    renderer.domElement.remove()
    rooms.forEach((r) => r.el?.remove())
  }

  return { update, dispose }
}
