import * as THREE from "three";

export function mountLoveScene(host) {
  if (!host) return;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 12);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const group = new THREE.Group();
  scene.add(group);
  const positions = [];
  const colors = [];
  for (let i = 0; i < 520; i++) {
    const t = (i / 520) * Math.PI * 2;
    const spread = 0.82 + 0.18 * Math.sin(i * 12.9898);
    const x = 16 * Math.pow(Math.sin(t), 3) / 17 * spread;
    const y = (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) / 17 * spread;
    const z = Math.sin(i * 4.7) * 1.2;
    positions.push(x * 2.8, y * 2.8, z);
    const tint = 0.35 + 0.65 * ((Math.sin(i * 1.7) + 1) / 2);
    colors.push(0.58 + tint * 0.25, 0.08 + tint * 0.09, 0.2 + tint * 0.15);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({ size: 0.045, vertexColors: true, transparent: true, opacity: 0.78, depthWrite: false, sizeAttenuation: true });
  const constellation = new THREE.Points(geometry, material);
  group.add(constellation);

  const curvePoints = [];
  for (let i = 0; i <= 180; i++) {
    const t = (i / 180) * Math.PI * 2;
    curvePoints.push(new THREE.Vector3(
      16 * Math.pow(Math.sin(t), 3) / 17 * 2.8,
      (13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t)) / 17 * 2.8,
      Math.sin(t * 3) * 0.18
    ));
  }
  const ribbonCurve = new THREE.CatmullRomCurve3(curvePoints, true);
  const ribbon = new THREE.Mesh(
    new THREE.TubeGeometry(ribbonCurve, 220, 0.009, 5, true),
    new THREE.MeshBasicMaterial({ color: 0x941d37, transparent: true, opacity: 0.38 })
  );
  group.add(ribbon);

  const ambient = new THREE.PointLight(0xffffff, 1.4);
  ambient.position.set(0, 4, 8);
  scene.add(ambient);
  let pointerX = 0, pointerY = 0, frame = 0;
  const onPointer = (event) => {
    const rect = host.getBoundingClientRect();
    pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;
    pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.35;
  };
  host.addEventListener("pointermove", onPointer, { passive: true });
  const resize = () => {
    const width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();

  const render = () => {
    frame = 0;
    group.rotation.y += ((pointerX * 0.42) - group.rotation.y) * 0.025;
    group.rotation.x += ((-pointerY * 0.32) - group.rotation.x) * 0.025;
    if (!reducedMotion) group.rotation.z = Math.sin(performance.now() * 0.00022) * 0.025;
    renderer.render(scene, camera);
    if (!reducedMotion) frame = requestAnimationFrame(render);
  };
  render();
  if (reducedMotion) {
    host.addEventListener("pointermove", () => {
      if (!frame) { frame = requestAnimationFrame(render); }
    }, { passive: true });
  }
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    host.removeEventListener("pointermove", onPointer);
    geometry.dispose(); material.dispose(); ribbon.geometry.dispose(); ribbon.material.dispose();
    renderer.dispose();
  };
}
