// Finds the main colours of a logo, on the visitor's own device. Throws if the picture can't be read.
export async function logoColours(file: File) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 80;
    const g = canvas.getContext('2d')!;
    g.drawImage(image, 0, 0, 80, 80);
    const p = g.getImageData(0, 0, 80, 80).data;
    // Close colours are counted together: [count, red, green, blue].
    const groups: Record<string, number[]> = {};
    for (let i = 0; i < p.length; i += 4) {
      if (p[i + 3] < 200) continue;
      const q = groups[[0, 1, 2].map(j => p[i + j] >> 5).join()] ??= [0, 0, 0, 0];
      q[0]++;
      for (let j = 0; j < 3; j++) q[j + 1] += p[i + j];
    }
    const found: number[][] = [];
    for (const q of Object.values(groups).sort((a, b) => b[0] - a[0])) {
      const c = q.slice(1).map(v => Math.round(v / q[0]));
      if (q[0] > 40 && found.every(f => Math.hypot(...f.map((v, j) => v - c[j])) > 60)) found.push(c);
      if (found.length > 4) break;
    }
    if (!found.length) throw new Error('No colours');
    return found.map(c => '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''));
  } finally {
    URL.revokeObjectURL(url);
  }
}
