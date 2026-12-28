import { R } from './kit'

// `lights` drive the glow and the room's on/off button; `fan` gets its own button;
// `detail` is the layout.js room opened by "All controls".
export const firstFloor = {
  origin: [796, 432],
  rooms: [
    { id: 'library', label: 'Library', shape: R(418, 148, 587, 339), lights: ['light.library_2'], detail: 'library', lamp: [570, 290] },
    { id: 'family_room', label: 'Family Room', shape: R(587, 148, 878, 391), lights: ['light.family_room'], fan: 'fan.family_room_family_room_fan_fan', temperature: 'sensor.family_room_temperature', detail: 'family_room', lamp: [615, 362] },
    { id: 'breakfast', label: 'Breakfast', shape: R(878, 148, 986, 339), lamp: [895, 165] },
    { id: 'kitchen', label: 'Kitchen', shape: R(986, 148, 1174, 339), lights: ['light.kitchen', 'switch.kitchen_pendant_light_switch'], detail: 'kitchen', lamp: [1076, 255] },
    { id: 'sun_room', label: 'Sunroom', shape: R(878, 26, 1002, 148), lights: ['light.sun_room', 'switch.family_room_sunroom_led_light'], detail: 'sun_room', lamp: [990, 130] },
    { id: 'hall', label: 'Hall', shape: R(490, 339, 933, 439), lights: ['switch.family_room_hallway_lights_switch'], lamp: [585, 355] },
    { id: 'powder', label: 'Powder', shape: R(418, 342, 490, 439), floor: 'tile' },
    { id: 'living_room', label: 'Living Room', shape: R(418, 439, 587, 650), lights: ['light.dimmer', 'switch.power_switch'], temperature: 'sensor.living_room_temperature', detail: 'living_room', lamp: [435, 465] },
    { id: 'foyer', label: 'Foyer', shape: R(587, 439, 704, 650), lights: ['light.foyer', 'switch.foyer_chandelier_switch'], detail: 'foyer', lamp: [605, 460] },
    { id: 'dining', label: 'Dining Room', shape: R(704, 439, 873, 650), lights: ['switch.s2_on_off_switch'], lamp: [720, 460] },
    { id: 'laundry', label: 'Laundry', shape: R(1010, 342, 1174, 439), lights: ['switch.laundry_room_light_switch'], detail: 'laundry', floor: 'tile', lamp: [1030, 360] },
    { id: 'garage', label: 'Garage', shape: R(873, 439, 1175, 838), lights: ['light.garage_1', 'light.garage_2'], detail: 'garage', floor: 'concrete', lamp: [1155, 460] },
  ],
  walls: `418,148,695,148;765,148,878,148;695,120,765,120;695,120,695,148;765,120,765,148;878,26,1002,26;878,26,878,178;1002,26,1002,148;1002,148,1174,148;1174,148,1174,838;878,314,878,339;418,148,418,650;587,148,587,339;418,339,543,339;577,339,587,339;418,439,540,439;490,342,490,349;490,381,490,439;490,406,498,406;528,406,537,406;537,406,537,439;613,391,772,391;613,391,613,398;613,430,613,439;613,439,826,439;866,439,1012,439;1046,439,1174,439;933,339,955,339;987,339,1018,339;1050,339,1174,339;933,339,933,377;933,377,1010,377;1010,339,1010,396;1010,432,1010,439;980,377,980,439;418,650,625,650;665,650,873,650;587,626,587,650;704,439,704,558;704,626,704,650;873,439,873,838;873,838,1175,838`,
  windows: [[600, 148, 680, 148], [778, 148, 857, 148], [458, 148, 542, 148], [1072, 148, 1112, 148], [446, 650, 550, 650], [735, 650, 840, 650], [878, 50, 878, 130]],
  furnish({ box, rug, plant, sofa, chair, car }) {
    box(580, 653, 708, 718, 0.02, 0x9a9088, -0.02) // porch
    // family room: TV on the library wall, sofa facing it
    rug(645, 205, 800, 335, 0x8f4f45)
    box(592, 215, 612, 315, 0.45, 0x7a5234); box(594, 222, 599, 308, 1, 0x141414, 0.6)
    sofa(770, 200, 825, 340, 0xe6dccb, 'e'); box(798, 222, 814, 250, 0.3, 0xd9824b, 0.5); box(690, 240, 730, 300, 0.35, 0x7a5234)
    box(705, 152, 759, 172, 1.3, 0x9c5b48); plant(610, 170); plant(855, 170)
    // kitchen and breakfast
    box(986, 148, 1174, 176, 0.9, 0xf2eee6); box(1146, 176, 1174, 310, 0.9, 0xf2eee6); box(1054, 227, 1098, 283, 0.9, 0x5d6f66); box(1054, 227, 1098, 283, 0.06, 0xd8d2c6, 0.9)
    box(1057, 303, 1097, 336, 1.7, 0xc9ccd0); box(1098, 310, 1132, 336, 1.7, 0x4a4744); box(1148, 215, 1172, 245, 0.05, 0x222222, 0.9); box(1070, 152, 1108, 172, 0.05, 0x8c9298, 0.9)
    box(905, 215, 960, 260, 0.6, 0x9a6a42); chair(885, 228, 0x6b4a32); chair(964, 228, 0x6b4a32)
    // dining
    rug(735, 490, 845, 610, 0x3f5f6b); box(762, 515, 820, 590, 0.62, 0x8a5a36)
    for (const y of [522, 560]) { chair(740, y, 0x4d3424); chair(825, y, 0x4d3424) }
    plant(855, 630)
    // living room
    rug(445, 500, 560, 620, 0xc0a878); sofa(450, 590, 555, 635, 0x5f7d8c); box(480, 540, 525, 565, 0.35, 0x7a5234); box(425, 480, 445, 580, 0.8, 0x7a5234); plant(440, 625)
    // library
    box(422, 155, 436, 300, 1.4, 0x6e4a2e)
    for (let i = 0; i < 14; i++) box(425, 160 + i * 10, 439, 167 + i * 10, 0.45, [0xa34a3c, 0x3f6b72, 0xc79a4b, 0x56704a][i % 4], 0.85)
    box(490, 180, 560, 215, 0.65, 0x8a5a36); chair(515, 225, 0x44556a); rug(465, 230, 560, 300, 0x7a6a8a); plant(570, 165)
    // sunroom, laundry, powder, pantry
    sofa(900, 36, 975, 71, 0xd9c9a3, 'n'); plant(895, 130); plant(985, 40)
    for (const x of [1094, 1130]) { box(x, 348, x + 30, 380, 0.9, 0xf4f4f2); box(x + 8, 380, x + 22, 382, 0.25, 0x44515c, 0.4) }
    box(425, 350, 445, 376, 0.8, 0xf2eee6); box(424, 400, 455, 425, 0.45, 0xf4f4f2); box(940, 343, 1003, 355, 1.2, 0x9a6a42)
    // white sedan and black SUV
    car(1022, 515, 0xf5f6f7,
      [[-3.8, 0.4], [3.8, 0.4], [3.85, 1.1], [2.5, 1.25], [-1.7, 1.2], [-3.7, 0.95]],
      [[-1.7, 1.2], [-0.7, 1.9], [1.4, 1.9], [2.5, 1.25]],
      [[-0.8, 1.84], [-0.6, 1.98], [1.3, 1.98], [1.5, 1.84]])
    car(1022, 685, 0x2a2d33,
      [[-3.7, 0.5], [3.7, 0.5], [3.75, 1.55], [-1.9, 1.55], [-3.65, 1.3]],
      [[-1.9, 1.55], [-1.15, 2.4], [3.35, 2.4], [3.72, 1.55]],
      [[-1.25, 2.34], [-1.05, 2.52], [3.3, 2.52], [3.42, 2.34]])
    // stairs: foyer flight, and the hall flight rising right to left
    for (let i = 0; i < 9; i++) box(660, 545 - i * 12, 702, 557 - i * 12, 0.1 + i * 0.16, 0x8a5a36)
    for (let i = 0; i < 9; i++) box(811 - i * 14, 394, 825 - i * 14, 436, 0.1 + i * 0.16, 0x8a5a36)
  },
}
