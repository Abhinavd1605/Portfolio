// Surround the six close-up locations with fields, villages and connecting roads.
export function region({ B, block, tree, rand, land, home, palm }) {
  const white = 0xfce6bb,
    road = 0x555353;
  for (let j = -2; j < 10; j++) {
    const x = j * 94;
    if (x < 340 || x > 480) {
      land(x, -142, 104, 25 + rand() * 58, true);
      land(x, 164, 95, 18 + rand() * 40, true);
    }
  }
  B(-72, -0.41, 0, 448, 2, 535, 0x83804f);
  B(777, -0.45, 0, 618, 2, 516, 0x83804f);
  B(312, -0.45, 0, 56, 2, 540, 0x83804f);
  for (let j = -6; j <= 11; j++) {
    for (let side of [-1, 1])
      land(j * 87, side * 268, 139, 25 + rand() * 43, true);
  }
  for (let z = -270; z <= 270; z += 5) {
    const l =
        156 + Math.sin(z * 0.056) * 12 + Math.cos(z * 0.1) * 6 + rand() * 6,
      r = 280 + Math.sin(z * 0.05) * 12 + rand() * 6;
    B(l - 20, 0.09, z, 40, 1.6, 5.3, 0x83804f);
    B(r + 21, 0.07, z, 42, 1.6, 5.3, 0x83804f);
    B(400 + Math.sin(z * 0.03) * 6, 0.05, z, 26, 1.68, 5.4, 0xe8c58d);
    B(470 + Math.cos(z * 0.04) * 10, 0.08, z, 36, 1.61, 5.4, 0x83804f);
    if (Math.abs(z) > 12)
      for (let x of [l, r, 462])
        for (let j = 0; j < 4; j++)
          B(x + rand() * 8, 0.41, z + rand() * 4, 3, 1.2, 3, 0x83804f, rand());
  }
  for (let n = 0; n < 700; n++) {
    const x = Math.floor(rand() * 50 - 9) * 21,
      z = Math.floor(rand() * 18 - 9) * 21;
    if ((x > 140 && x < 350) || (x > 349 && x < 477) || Math.abs(z) < 41)
      continue;
    B(
      x,
      1.017,
      z,
      20.6,
      0.05,
      20.3,
      [0xb4a052, 0x8b9647, 0x797941, 0xa6854f][n % 4],
    );
    if (n % 4 === 0) tree(x + 8, z + 9, 4 + rand() * 4);
  }
  for (let x of [-66, 108, 316, 495, 587, 713]) {
    for (let j = -3; j <= 3; j++) {
      for (let k of [-1, 1]) {
        if (x < 310) home(x + j * 7, k * 49);
        else
          block(
            x + j * 7,
            k * 51,
            6,
            1 + Math.floor(rand() * 4),
            j % 2 ? 0xd29969 : white,
          );
      }
    }
  }
  for (let x of [29, 366, 591]) {
    let w = x === 29 ? 232 : x === 366 ? 88 : 242;
    B(x, 1.09, 36, w, 0.13, 7, road);
    for (let j = -w / 2; j < w / 2; j += 6) {
      B(x + j, 1.16, 36, 3, 0.023, 0.14, white);
      if (j % 3 === 0 && rand() < 0.6) palm(x + j, 41, 5 + rand() * 4);
    }
  }
  for (let j = 0; j < 90; j++) {
    let x = 500 + rand() * 258;
    if (Math.abs(x - 519) < 35 || Math.abs(x - 665) < 29) continue;
    block(x, -90 + rand() * 117, 7, 1 + Math.floor(rand() * 6), white);
  }
}
