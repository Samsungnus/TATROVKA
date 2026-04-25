import "./style.css";
import * as THREE from "three";

const canvas = document.querySelector("#scene");
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x05060a, 14, 34);

const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(7, 2.8, 7);

const group = new THREE.Group();
scene.add(group);

const floorGeometry = new THREE.CircleGeometry(10, 64);
const floorMaterial = new THREE.MeshStandardMaterial({
  color: 0x090b11,
  metalness: 0.35,
  roughness: 0.8,
});
const floor = new THREE.Mesh(floorGeometry, floorMaterial);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.2;
scene.add(floor);

const bodyMaterial = new THREE.MeshStandardMaterial({
  color: 0x7a7f86,
  metalness: 0.95,
  roughness: 0.22,
});

const accentMaterial = new THREE.MeshStandardMaterial({
  color: 0x323743,
  metalness: 0.85,
  roughness: 0.3,
});

const glassMaterial = new THREE.MeshPhysicalMaterial({
  color: 0x8ea8c9,
  transmission: 0.75,
  roughness: 0.08,
  metalness: 0.1,
  transparent: true,
  opacity: 0.5,
});

const baseBody = new THREE.Mesh(new THREE.BoxGeometry(5.0, 0.55, 2.22), bodyMaterial);
baseBody.position.y = 0.05;
group.add(baseBody);

const upperBody = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.55, 1.95), bodyMaterial);
upperBody.position.set(-0.25, 0.45, 0);
group.add(upperBody);

const hood = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.26, 1.9), bodyMaterial);
hood.position.set(1.55, 0.38, 0);
hood.rotation.z = -0.03;
group.add(hood);

const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.3, 1.85), bodyMaterial);
trunk.position.set(-2.08, 0.42, 0);
trunk.rotation.z = 0.03;
group.add(trunk);

const roof = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.48, 1.58), bodyMaterial);
roof.position.set(-0.45, 0.95, 0);
group.add(roof);

const windshield = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.45, 1.52), glassMaterial);
windshield.position.set(0.48, 0.9, 0);
windshield.rotation.z = -0.52;
group.add(windshield);

const rearWindow = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.35, 1.5), glassMaterial);
rearWindow.position.set(-1.38, 0.84, 0);
rearWindow.rotation.z = 0.48;
group.add(rearWindow);

const sideWindowLeft = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.34, 0.04), glassMaterial);
sideWindowLeft.position.set(-0.45, 0.9, 0.8);
group.add(sideWindowLeft);

const sideWindowRight = sideWindowLeft.clone();
sideWindowRight.position.z = -0.8;
group.add(sideWindowRight);

const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.3, 2.12), accentMaterial);
frontBumper.position.set(2.24, -0.02, 0);
group.add(frontBumper);

const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.3, 2.08), accentMaterial);
rearBumper.position.set(-2.32, -0.03, 0);
group.add(rearBumper);

const sideSkirtLeft = new THREE.Mesh(new THREE.BoxGeometry(4.25, 0.14, 0.12), accentMaterial);
sideSkirtLeft.position.set(-0.1, -0.18, 1.04);
group.add(sideSkirtLeft);

const sideSkirtRight = sideSkirtLeft.clone();
sideSkirtRight.position.z = -1.04;
group.add(sideSkirtRight);

const wheelArchGeometry = new THREE.BoxGeometry(0.9, 0.42, 0.42);
const wheelArchPositions = [
  [1.45, 0.2, 1.03],
  [1.45, 0.2, -1.03],
  [-1.45, 0.2, 1.03],
  [-1.45, 0.2, -1.03],
];
wheelArchPositions.forEach(([x, y, z]) => {
  const arch = new THREE.Mesh(wheelArchGeometry, bodyMaterial);
  arch.position.set(x, y, z);
  group.add(arch);
});

const wheelMaterial = new THREE.MeshStandardMaterial({
  color: 0x0f1116,
  metalness: 0.5,
  roughness: 0.55,
});

const rimMaterial = new THREE.MeshStandardMaterial({
  color: 0x939aa3,
  metalness: 1,
  roughness: 0.2,
});

const wheelPositions = [
  [1.45, -0.33, 1.14],
  [1.45, -0.33, -1.14],
  [-1.45, -0.33, 1.14],
  [-1.45, -0.33, -1.14],
];

wheelPositions.forEach(([x, y, z]) => {
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.47, 0.42, 34), wheelMaterial);
  tire.rotation.x = Math.PI / 2;
  tire.position.set(x, y, z);

  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.43, 24), rimMaterial);
  rim.rotation.x = Math.PI / 2;
  rim.position.set(x, y, z);

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.44, 16), accentMaterial);
  hub.rotation.x = Math.PI / 2;
  hub.position.set(x, y, z);

  group.add(tire);
  group.add(rim);
  group.add(hub);
});

const lightStripMaterial = new THREE.MeshStandardMaterial({
  color: 0xdfe7ff,
  emissive: 0x8aa3d5,
  emissiveIntensity: 1.5,
  metalness: 0.4,
  roughness: 0.2,
});

const frontLight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 1.1), lightStripMaterial);
frontLight.position.set(2.52, 0.16, 0);
group.add(frontLight);

const rearLight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.08, 1.24), lightStripMaterial);
rearLight.position.set(-2.5, 0.2, 0);
group.add(rearLight);

const mirrorGeometry = new THREE.BoxGeometry(0.16, 0.08, 0.24);
const mirrorLeft = new THREE.Mesh(mirrorGeometry, accentMaterial);
mirrorLeft.position.set(0.45, 0.82, 1.06);
group.add(mirrorLeft);

const mirrorRight = mirrorLeft.clone();
mirrorRight.position.z = -1.06;
group.add(mirrorRight);

const underglow = new THREE.PointLight(0x4f6484, 3.2, 10, 2);
underglow.position.set(0, -0.45, 0);
group.add(underglow);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
keyLight.position.set(6, 8, 6);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x88a0c8, 0.85);
fillLight.position.set(-8, 3, -4);
scene.add(fillLight);

const backLight = new THREE.PointLight(0xa5b6d9, 1.6, 18);
backLight.position.set(-6, 2, -6);
scene.add(backLight);

const ambient = new THREE.AmbientLight(0x6f7d99, 0.35);
scene.add(ambient);

group.position.y = -0.15;

const clock = new THREE.Clock();

function animate() {
  const elapsed = clock.getElapsedTime();
  const orbitRadius = 8;
  const speed = 0.12;
  const angle = elapsed * speed;

  camera.position.x = Math.cos(angle) * orbitRadius;
  camera.position.z = Math.sin(angle) * orbitRadius;
  camera.position.y = 2.65 + Math.sin(elapsed * 0.35) * 0.1;
  camera.lookAt(0, 0.45, 0);

  group.rotation.y = Math.sin(elapsed * 0.45) * 0.06;
  underglow.intensity = 2.8 + Math.sin(elapsed * 2.1) * 0.2;

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
