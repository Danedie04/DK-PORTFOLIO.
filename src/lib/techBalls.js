// techBalls.js — FIX 3: White glossy spheres with tech SVG logos, spread across full canvas
import * as THREE from 'three';

const SKILLS = [
  { label: 'HTML',       icon: '🔶', color: '#e34f26' },
  { label: 'CSS',        icon: '🔷', color: '#264de4' },
  { label: 'JS',         icon: 'JS',  color: '#f7df1e', textColor: '#000' },
  { label: 'React',      icon: '⚛',  color: '#61dafb', textColor: '#000' },
  { label: 'Python',     icon: '🐍',  color: '#3776ab' },
  { label: 'Node',       icon: '⬡',  color: '#339933' },
  { label: 'Git',        icon: '⎇',  color: '#f05032' },
  { label: 'Figma',      icon: '✦',  color: '#a259ff' },
  { label: 'GCP',        icon: '☁',  color: '#4285f4' },
  { label: 'Java',       icon: '☕',  color: '#e76f00' },
  { label: 'Next.js',    icon: '▲',  color: '#ffffff', textColor: '#000' },
  { label: 'Tailwind',   icon: '~',  color: '#38bdf8', textColor: '#000' },
];

function makeTexture(skill) {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const ctx = c.getContext('2d');

  // White glossy sphere base — gradient background
  const bg = ctx.createRadialGradient(size*0.38, size*0.32, size*0.05, size*0.5, size*0.5, size*0.5);
  bg.addColorStop(0, '#ffffff');
  bg.addColorStop(0.45, '#e8e8f0');
  bg.addColorStop(1, '#b8b8cc');
  ctx.beginPath();
  ctx.arc(size/2, size/2, size/2, 0, Math.PI*2);
  ctx.fillStyle = bg;
  ctx.fill();

  // Subtle color tint ring around edge
  ctx.beginPath();
  ctx.arc(size/2, size/2, size/2 - 2, 0, Math.PI*2);
  ctx.strokeStyle = skill.color + '88';
  ctx.lineWidth = 8;
  ctx.stroke();

  // Specular highlight
  const spec = ctx.createRadialGradient(size*0.3, size*0.25, 2, size*0.35, size*0.3, size*0.22);
  spec.addColorStop(0, 'rgba(255,255,255,0.92)');
  spec.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.beginPath();
  ctx.arc(size*0.35, size*0.30, size*0.22, 0, Math.PI*2);
  ctx.fillStyle = spec;
  ctx.fill();

  // Tech label — icon on top, text below
  const tc = skill.textColor || '#333';
  ctx.fillStyle = tc;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Icon / symbol
  ctx.font = `bold 54px Arial, sans-serif`;
  ctx.fillText(skill.icon, size/2, size*0.42);

  // Label text
  ctx.font = `bold 28px Arial, sans-serif`;
  ctx.fillStyle = tc === '#000' ? '#222' : '#111';
  ctx.fillText(skill.label, size/2, size*0.68);

  return new THREE.CanvasTexture(c);
}

export function initTechBalls(canvas) {
  const W = canvas.offsetWidth || innerWidth;
  const H = canvas.offsetHeight || innerHeight;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(W, H);
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();

  // FIX 3: Camera pulled back enough to see all balls spread across
  const camera = new THREE.PerspectiveCamera(55, W / H, 0.1, 100);
  camera.position.set(0, 0, 12);

  // Lights for glossy white spheres
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const dir = new THREE.DirectionalLight(0xffffff, 1.5);
  dir.position.set(5, 10, 8); dir.castShadow = true; scene.add(dir);
  const pt1 = new THREE.PointLight(0xc481ff, 1.5, 30);
  pt1.position.set(-6, 5, 6); scene.add(pt1);
  const pt2 = new THREE.PointLight(0x4488ff, 1.0, 25);
  pt2.position.set(6, -3, 8); scene.add(pt2);

  // Shadow floor (invisible)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.ShadowMaterial({ opacity: 0.15 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -4;
  floor.receiveShadow = true;
  scene.add(floor);

  // FIX 3: Create 12 white glossy spheres spread evenly across viewport
  const balls = SKILLS.map((sk, i) => {
    const r = 1.0 + Math.random() * 0.35; // varied sizes like moncy
    const geo = new THREE.SphereGeometry(r, 48, 48);
    const mat = new THREE.MeshStandardMaterial({
      map: makeTexture(sk),
      roughness: 0.08,
      metalness: 0.05,
      envMapIntensity: 0.6,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    // FIX 3: Spread balls across full canvas width, not bunched at bottom
    // Arrange in a wide spread pattern
    const cols = 4, rows = 3;
    const col = i % cols;
    const row = Math.floor(i / cols);
    const spreadX = (col - (cols-1)/2) * 5.5 + (Math.random()-0.5) * 1.5;
    const spreadY = (row - (rows-1)/2) * 3.5 + (Math.random()-0.5) * 1.0;
    const spreadZ = (Math.random()-0.5) * 2;

    mesh.position.set(spreadX, spreadY + 6, spreadZ); // start above viewport

    // Initial velocity — fall down
    const vel = new THREE.Vector3(
      (Math.random()-0.5) * 0.04,
      -0.02 - Math.random() * 0.02,
      0
    );

    scene.add(mesh);
    return { mesh, vel, r, restY: spreadY };
  });

  // Physics bounds — spread wide
  const BX = 10, BY = 4.5;
  let settled = 0;
  let mouseX = 0, mouseY = 0;

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    mouseY = -((e.clientY - rect.top) / rect.height - 0.5) * 9;
  });

  function animate() {
    requestAnimationFrame(animate);
    const t = Date.now() * 0.001;

    balls.forEach((b, i) => {
      // Gravity pull
      b.vel.y -= 0.0012;

      // Float oscillation once settled
      const floatY = Math.sin(t * 0.6 + i * 0.8) * 0.004;
      b.vel.y += floatY;
      b.vel.x += Math.sin(t * 0.4 + i * 1.2) * 0.0008;

      b.mesh.position.add(b.vel);

      // Slow rotation on all axes
      b.mesh.rotation.x += 0.006;
      b.mesh.rotation.y += 0.009;
      b.mesh.rotation.z += 0.003;

      // Wall bouncing
      if (b.mesh.position.x + b.r > BX)  { b.vel.x *= -0.75; b.mesh.position.x = BX - b.r; }
      if (b.mesh.position.x - b.r < -BX) { b.vel.x *= -0.75; b.mesh.position.x = -BX + b.r; }
      if (b.mesh.position.y + b.r > BY)  { b.vel.y *= -0.75; b.mesh.position.y = BY - b.r; }
      if (b.mesh.position.y - b.r < -BY) { b.vel.y *= -0.75; b.mesh.position.y = -BY + b.r; }

      // Cursor repulsion
      const dx = b.mesh.position.x - mouseX;
      const dy = b.mesh.position.y - mouseY;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 4.5 && dist > 0.01) {
        const force = (4.5 - dist) / 4.5 * 0.025;
        b.vel.x += (dx / dist) * force;
        b.vel.y += (dy / dist) * force;
      }

      // Ball-ball simple collision
      balls.forEach((b2, j) => {
        if (i >= j) return;
        const ddx = b.mesh.position.x - b2.mesh.position.x;
        const ddy = b.mesh.position.y - b2.mesh.position.y;
        const d = Math.sqrt(ddx*ddx + ddy*ddy);
        const minD = b.r + b2.r;
        if (d < minD && d > 0.001) {
          const overlap = (minD - d) / 2;
          const nx = ddx / d, ny = ddy / d;
          b.mesh.position.x += nx * overlap;
          b.mesh.position.y += ny * overlap;
          b2.mesh.position.x -= nx * overlap;
          b2.mesh.position.y -= ny * overlap;
          const dot = (b.vel.x - b2.vel.x) * nx + (b.vel.y - b2.vel.y) * ny;
          if (dot < 0) {
            b.vel.x -= dot * nx * 0.6;
            b.vel.y -= dot * ny * 0.6;
            b2.vel.x += dot * nx * 0.6;
            b2.vel.y += dot * ny * 0.6;
          }
        }
      });

      // Drag
      b.vel.x *= 0.993;
      b.vel.y *= 0.993;
    });

    renderer.render(scene, camera);
  }
  animate();

  const ro = new ResizeObserver(() => {
    const W = canvas.offsetWidth, H = canvas.offsetHeight;
    renderer.setSize(W, H);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  });
  ro.observe(canvas);
}
