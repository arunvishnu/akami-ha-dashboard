import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// All coordinates are pixels traced from the floor plan drawings (about 14 px per foot).
export const u = (v) => v / 28
export const R = (x, y, a, b) => [[x, y], [a, y], [a, b], [x, b]]

// Drawing helpers for one floor. `origin` is the plan point placed at the scene centre.
export function createKit(scene, origin) {
  const X = (x) => u(x - origin[0])
  const Z = (y) => u(y - origin[1])
  const mat = (color, extra) => new THREE.MeshStandardMaterial({ color, roughness: 0.75, ...extra })
  const add = (geometry, material, x, y, z, parent = scene) => {
    const m = new THREE.Mesh(geometry, material)
    m.position.set(x, y, z)
    m.castShadow = m.receiveShadow = true
    parent.add(m)
    return m
  }
  const box = (x, y, a, b, h, color, base = 0) => {
    const w = u(a - x), d = u(b - y)
    const geo = new RoundedBoxGeometry(w, h, d, 2, Math.min(0.07, w / 3, h / 3, d / 3))
    return add(geo, mat(color), X((x + a) / 2), base + h / 2, Z((y + b) / 2))
  }
  const wall = ([a, b, c, d], height = 1.5, color = 0xe9ddcd, cap = 0x6b5a4c, thick = 0.2) => {
    const len = Math.hypot(u(c - a), u(d - b))
    const rot = -Math.atan2(d - b, c - a)
    const x = X((a + c) / 2), z = Z((b + d) / 2)
    add(new THREE.BoxGeometry(len + thick, height, thick), mat(color), x, height / 2, z).rotation.y = rot
    add(new THREE.BoxGeometry(len + thick + 0.02, 0.08, thick + 0.02), mat(cap), x, height + 0.04, z).rotation.y = rot
  }
  const window_ = ([a, b, c, d]) => wall([a, b, c, d], 1.56, 0x8fb4d8, 0x8fb4d8, 0.1)

  const rug = (x, y, a, b, color) => box(x, y, a, b, 0.03, color)
  const plant = (x, y) => {
    box(x - 8, y - 8, x + 8, y + 8, 0.4, 0xb5623f)
    add(new THREE.IcosahedronGeometry(0.45, 1), mat(0x4f7d4a), X(x), 0.85, Z(y))
  }
  // `back` is the side the sofa's backrest is on: 'n', 's' or 'e'.
  const sofa = (x, y, a, b, color, back = 's') => {
    box(x, y, a, b, 0.4, color, 0.08)
    if (back === 'e') {
      box(a - 12, y, a, b, 0.9, color); box(x, y, a, y + 12, 0.65, color); box(x, b - 12, a, b, 0.65, color)
    } else {
      const [top, bottom] = back === 's' ? [b - 10, b] : [y, y + 10]
      box(x, top, a, bottom, 0.9, color); box(x, y, x + 10, b, 0.65, color); box(a - 10, y, a, b, 0.65, color)
    }
  }
  const chair = (x, y, color) => { box(x, y, x + 17, y + 17, 0.45, color); box(x, y, x + 4, y + 17, 0.95, color) }
  // `head` is the side the headboard is on: 'w' or 'e'.
  const bed = (x, y, a, b, color, head = 'w') => {
    const west = head === 'w'
    box(x, y, a, b, 0.35, 0x7a5234)
    box(x + 4, y + 4, a - 4, b - 4, 0.25, 0xf2eee6, 0.35)
    box(west ? x + 40 : x + 4, y + 4, west ? a - 4 : a - 40, b - 4, 0.08, color, 0.58)
    box(west ? x : a - 7, y, west ? x + 7 : a, b, 1.1, 0x5d4030)
    const px = west ? x + 12 : a - 34
    box(px, y + 10, px + 22, (y + b) / 2 - 4, 0.16, 0xffffff, 0.6)
    box(px, (y + b) / 2 + 4, px + 22, b - 10, 0.16, 0xffffff, 0.6)
  }

  // Cars are parked nose towards -x.
  const car = (px, py, color, body, glass, roof) => {
    const g = new THREE.Group()
    g.position.set(X(px), 0, Z(py))
    scene.add(g)
    const slab = (pts, width, material) => {
      const shape = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)))
      const geo = new THREE.ExtrudeGeometry(shape, { depth: width - 0.16, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 3 })
      geo.translate(0, 0, -(width - 0.16) / 2)
      add(geo, material, 0, 0, 0, g)
    }
    const paint = mat(color, { roughness: 0.3, metalness: 0.25 })
    slab(body, 2.9, paint)
    slab(glass, 2.62, mat(0x26323d, { roughness: 0.15, metalness: 0.4 }))
    slab(roof, 2.68, paint)
    const front = Math.min(...body.map((p) => p[0])), rear = Math.max(...body.map((p) => p[0]))
    for (const x of [front * 0.64, rear * 0.64]) for (const z of [-1.4, 1.4]) {
      for (const [r, w, c] of [[0.5, 0.36, 0x141414], [0.27, 0.4, 0xb9bec4]]) {
        add(new THREE.CylinderGeometry(r, r, w, 24), mat(c), x, 0.5, z, g).rotation.x = Math.PI / 2
      }
    }
    for (const z of [-0.95, 0.95]) for (const [x, c] of [[front - 0.07, 0xfff3c4], [rear + 0.07, 0xc4231b]]) {
      add(new THREE.BoxGeometry(0.08, 0.18, 0.55), mat(c), x, 0.88, z, g)
    }
  }

  return { X, Z, mat, add, box, wall, window: window_, rug, plant, sofa, chair, bed, car }
}
