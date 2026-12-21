// Each strand is a tilted ellipse on a wavy ring. Projecting its two axes
// lets Canvas draw the whole strand with a single transformed circle.
function createSculpture(canvas) {
  const ctx = canvas.getContext('2d');
  const palettes = [
    ['#ff551c', '#ff8742', '#ffdbc0', '#d8abff', '#9080ff'],
    ['#d9ff54', '#aaf470', '#d4ffca', '#53f0d5', '#44bbee'],
    ['#8873ff', '#b39eff', '#ffd2fa', '#ff72c8', '#ff3887'],
  ];
  const settings = { twist: 45, density: 74, palette: 0 };
  const { sin, cos, PI } = Math;
  let phase = 0;
  let playing = false;
  let visible = false;
  let previousTime = 0;
  let frame = 0;

  function draw() {
    const { width, height } = canvas;
    if (!width || !height) return;
    const { twist, density, palette } = settings;
    const elevation = 0.87 + 0.08 * sin(phase);
    const tilt = -0.38 + 0.11 * sin(phase);
    const loops = [];
    let left = Infinity,
      top = Infinity,
      right = -Infinity,
      bottom = -Infinity;

    for (let i = 0; i < density; i++) {
      const angle = (2 * PI * i) / density + phase * 0.08;
      const c = cos(angle),
        s = sin(angle);
      function project(radius, tangent, z) {
        const x = radius * c - tangent * s;
        const d = radius * s + tangent * c;
        const y = d * cos(elevation) - z * sin(elevation);
        return [
          x * cos(tilt) - y * sin(tilt),
          x * sin(tilt) + y * cos(tilt),
          d * sin(elevation) + z * cos(elevation),
        ];
      }

      const wave = (0.25 + twist * 0.003) * sin(2 * angle + 0.8 + phase);
      const [x, y, depth] = project(1 + 0.09 * sin(3 * angle + phase), 0, wave);
      const turn = 1.5 * angle + twist * 0.02 + phase + 0.09;
      const [ax, ay] = project(0.72 * cos(turn), 0.33 * sin(turn), 0.72 * sin(turn));
      const [bx, by] = project(-0.28 * sin(turn), 0, 0.28 * cos(turn));
      loops.push({ x, y, depth, ax, ay, bx, by });

      // Exact projected bounds keep every pose centered, even at low density.
      const rx = Math.hypot(ax, bx),
        ry = Math.hypot(ay, by);
      left = Math.min(left, x - rx);
      right = Math.max(right, x + rx);
      top = Math.min(top, y - ry);
      bottom = Math.max(bottom, y + ry);
    }

    const sx = (width * 0.9) / (right - left);
    const sy = (height * 0.88) / (bottom - top);
    const gradient = ctx.createLinearGradient(0.07 * width, 0.12 * height, 0.93 * width, 0.88 * height);
    palettes[palette].forEach((color, i) => gradient.addColorStop(i / 4, color));
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = gradient;
    const weight = Math.max(0.9, Math.min(1.35, width / 530 / ratio())) * ratio();
    for (const { x, y, depth, ax, ay, bx, by } of loops) {
      const cx = width * 0.05 + (x - left) * sx;
      const cy = height * 0.06 + (y - top) * sy;
      ctx.setTransform(ax * sx, ay * sy, bx * sx, by * sy, cx, cy);
      ctx.beginPath();
      ctx.arc(0, 0, 1, 0, PI * 2);
      ctx.resetTransform();
      // A faint wider pass adds a soft edge without a full-canvas blur.
      ctx.globalAlpha = 0.07;
      ctx.lineWidth = weight * 4;
      ctx.stroke();
      ctx.globalAlpha = 0.74 + depth * 0.2;
      ctx.lineWidth = weight;
      ctx.stroke();
    }
  }

  function schedule() {
    if (visible && !frame) frame = requestAnimationFrame(render);
  }

  function render(time) {
    frame = 0;
    if (playing) {
      if (previousTime) phase += Math.min(time - previousTime, 50) * 0.00036;
      previousTime = time;
      schedule();
    }
    draw();
  }

  const ratio = () => Math.min(devicePixelRatio, 2);
  new ResizeObserver(([{ contentRect }]) => {
    canvas.width = Math.round(contentRect.width * ratio());
    canvas.height = Math.round(contentRect.height * ratio());
    // Keep a still frame for full-page previews, even before scrolling to the lab.
    draw();
  }).observe(canvas);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) {
      cancelAnimationFrame(frame);
      frame = previousTime = 0;
    } else {
      schedule();
    }
  }).observe(canvas);

  return {
    update(values) {
      Object.assign(settings, values);
      schedule();
    },
    setPlaying(value) {
      playing = value;
      previousTime = 0;
      schedule();
    },
  };
}
