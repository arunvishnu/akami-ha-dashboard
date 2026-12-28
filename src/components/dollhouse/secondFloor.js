import { R } from './kit'

export const secondFloor = {
  origin: [796, 493],
  rooms: [
    { id: 'akshit_bedroom', label: "Akshit's Room", shape: R(418, 148, 587, 339), lights: ['light.akshitfan_light'], fan: 'fan.akshitfan_fan', temperature: 'sensor.akshit_bedroom_temperature', detail: 'akshit_bedroom', lamp: [565, 165] },
    { id: 'akshit_closet', label: '', shape: R(418, 342, 535, 372) },
    { id: 'akshit_bath', label: 'Akshit Bath', shape: R(418, 372, 535, 481), fan: 'switch.akshit_bath_exhaust_fan_sonoff_1000989ef0', floor: 'tile' },
    { id: 'guest_bedroom', label: 'Guest Room', shape: R(418, 481, 586, 650), lights: ['light.guest_bedroom_guest_bedroom_fan_light'], fan: 'fan.guest_bedroom_guest_bedroom_fan_fan', detail: 'guest_bedroom', lamp: [565, 630] },
    { id: 'hall', label: 'Hall', shape: [[535, 339], [877, 339], [877, 439], [802, 439], [802, 388], [611, 388], [611, 439], [586, 439], [586, 462], [535, 462]], lights: ['switch.second_floor_hallway_lights_switch'], lamp: [850, 360] },
    { id: 'ami_bath', label: 'Ami Bath', shape: R(586, 590, 709, 650), fan: 'switch.ami_bath_exhaust_fan_sonoff_10009c27d7', floor: 'tile' },
    { id: 'ami_bedroom', label: "Ami's Room", shape: R(709, 439, 877, 650), lights: ['light.ami_bedroom_ami_fan_light', 'light.ami_bedroom_led'], fan: 'fan.ami_bedroom_ami_fan_fan', temperature: 'sensor.ami_bedroom_temperature', detail: 'ami_bedroom', lamp: [730, 630] },
    { id: 'master_bedroom', label: 'Master Bedroom', shape: R(877, 346, 1175, 576), lights: ['light.master_bedroom', 'light.master_bedroom_master_bedroom_fan_light'], fan: 'fan.master_bedroom_master_bedroom_fan_fan', detail: 'master_bedroom', lamp: [1155, 365] },
    { id: 'dressing', label: '', shape: R(970, 246, 1029, 346) },
    { id: 'wic_north', label: 'Closet', shape: R(877, 148, 1029, 246) },
    { id: 'wic_south', label: 'Closet', shape: R(877, 246, 970, 346) },
    { id: 'master_bath', label: 'Master Bath', shape: R(1029, 148, 1175, 346), fan: 'switch.master_bath_exhaust_fan_sonoff_1000987cf3', floor: 'tile' },
    { id: 'office', label: 'Office', shape: R(940, 576, 1109, 838), lights: ['light.office', 'light.office_front'], temperature: 'sensor.arun_office_temperature', detail: 'office', lamp: [960, 600] },
  ],
  walls: `418,148,877,148;877,148,1175,148;1175,148,1175,576;418,148,418,650;418,650,877,650;877,576,974,576;1073,576,1175,576;940,576,940,838;1109,576,1109,838;940,838,1109,838;587,148,587,339;877,148,877,350;877,420,877,650;418,339,542,339;580,339,587,339;418,372,535,372;507,342,507,372;535,372,535,404;535,440,535,481;418,481,500,481;528,481,535,481;490,445,490,481;490,445,535,445;535,462,541,462;577,462,586,462;586,439,586,650;586,590,709,590;709,439,709,616;709,646,709,650;709,439,832,439;869,439,877,439;803,439,803,470;709,470,730,470;786,470,803,470;1029,148,1029,262;1029,292,1029,346;877,246,984,246;1016,246,1029,246;970,246,970,280;970,314,970,346;877,346,970,346;1029,346,1175,346;1076,300,1082,300;1112,300,1175,300;1076,300,1076,346;1029,314,1037,314;1065,314,1076,314`,
  windows: [[460, 148, 542, 148], [684, 148, 777, 148], [1076, 148, 1108, 148], [1175, 160, 1175, 222], [1175, 310, 1175, 338], [418, 395, 418, 435], [464, 650, 542, 650], [626, 650, 666, 650], [751, 650, 829, 650], [1175, 368, 1175, 410], [1175, 512, 1175, 552], [983, 838, 1065, 838]],
  furnish({ box, wall, rug, plant, sofa, chair, bed }) {
    // open to the floor below, with railings
    box(590, 152, 874, 334, 0.02, 0x2b2420, -1.6); box(590, 442, 658, 587, 0.02, 0x2b2420, -1.6)
    for (const r of [[587, 337, 877, 337], [586, 438, 658, 438], [611, 388, 802, 388], [656, 439, 656, 556]]) wall(r, 0.6, 0x8a5a36, 0x5d4030, 0.08)
    // stairs going down: from the hall towards the right, and in the foyer
    for (let i = 0; i < 9; i++) box(613 + i * 21, 392, 634 + i * 21, 436, 0.12, 0x8a5a36, -0.2 - i * 0.16)
    for (let i = 0; i < 9; i++) box(662, 443 + i * 12, 706, 455 + i * 12, 0.12, 0x8a5a36, -0.2 - i * 0.16)
    // garage roof
    box(880, 580, 937, 838, 0.05, 0x4a4440, -0.05); box(1112, 580, 1175, 838, 0.05, 0x4a4440, -0.05)
    // bedrooms
    bed(424, 190, 522, 280, 0x3d5a80); box(424, 168, 446, 188, 0.5, 0x7a5234); box(530, 155, 578, 178, 0.7, 0x8a5a36); chair(545, 184, 0x44556a); rug(500, 220, 565, 300, 0x56704a)
    bed(424, 530, 522, 620, 0x8f7a5a); box(424, 508, 446, 528, 0.5, 0x7a5234); box(540, 640, 575, 648, 1, 0x8a5a36)
    // Ami: headboard on the foyer/bath wall, dresser opposite
    bed(713, 505, 809, 595, 0xc7708a, 'w'); box(713, 481, 735, 503, 0.5, 0x7a5234); box(851, 500, 873, 600, 0.9, 0xf2eee6); rug(765, 495, 845, 610, 0x7a6a8a)
    bed(1062, 418, 1169, 530, 0x5d6f8c, 'e'); box(1146, 394, 1169, 416, 0.5, 0x7a5234); box(1146, 532, 1169, 554, 0.5, 0x7a5234)
    box(882, 440, 900, 540, 0.45, 0x7a5234); box(884, 448, 889, 532, 0.9, 0x141414, 0.6); rug(960, 420, 1100, 530, 0x8f4f45); plant(895, 560); sofa(940, 362, 1010, 396, 0xd9c9a3, 'n')
    // closets
    box(424, 346, 502, 368, 1.2, 0x9a6a42); box(712, 443, 800, 466, 1.2, 0x9a6a42)
    box(882, 153, 1024, 170, 1.2, 0x9a6a42); box(882, 153, 899, 241, 1.2, 0x9a6a42); box(882, 252, 899, 340, 1.2, 0x9a6a42); box(899, 323, 964, 340, 1.2, 0x9a6a42)
    // bathrooms
    box(422, 448, 488, 478, 0.55, 0xf4f4f2); box(466, 376, 532, 396, 0.85, 0xf2eee6); box(426, 376, 448, 402, 0.45, 0xf4f4f2)
    box(590, 594, 620, 646, 0.55, 0xf4f4f2); box(668, 594, 704, 614, 0.85, 0xf2eee6); box(634, 594, 656, 620, 0.45, 0xf4f4f2)
    box(1033, 153, 1057, 232, 0.85, 0xf2eee6); box(1125, 155, 1170, 228, 0.55, 0xf4f4f2); box(1133, 246, 1170, 296, 0.1, 0x9fc4d8); box(1140, 312, 1170, 336, 0.45, 0xf4f4f2)
    // office
    box(1070, 650, 1103, 740, 0.7, 0x8a5a36); box(1090, 672, 1095, 718, 0.55, 0x141414, 0.75); chair(1046, 686, 0x44556a)
    box(945, 690, 962, 790, 1.4, 0x6e4a2e); rug(975, 650, 1070, 770, 0x3f5f6b); sofa(985, 795, 1065, 830, 0x5f7d8c, 's'); plant(1092, 820)
  },
}
