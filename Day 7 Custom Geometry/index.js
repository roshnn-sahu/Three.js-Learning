// Import Three.js and required helpers
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// Get the canvas element from the page
const canvas = document.getElementById("canvas");

// Track the current viewport size for camera and renderer
const size = {
  width: window.innerWidth,
  height: window.innerHeight,
};

// Create the scene and camera
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  size.width / size.height,
  0.01,
  1000,
);
camera.position.set(0, 0, 5);

// Create and configure the renderer
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(size.width, size.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Create a mesh and add it to the scene
//const geometry = new THREE.BoxGeometry(1, 1, 1);
const geometry = new THREE.BufferGeometry();
const count = 500;
const array = new Float32Array(count * 3);
for (let i = 0; i < count; i++) {
  array[i] = Math.random() - 0.5;
}

geometry.setAttribute("position", new THREE.BufferAttribute(array, 3));
const material = new THREE.MeshBasicMaterial({
  color: 0x00ff00,
  wireframe: true,
  wireframeLinewidth: 2,
});
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// Set up orbit controls for camera interaction
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enableZoom = true;
controls.minDistance = 1.5;
controls.maxDistance = 10;
controls.target.copy(cube.position);
controls.update();

// Update camera and renderer when the window is resized

window.addEventListener("dblclick", () => {
  if (!document.fullscreenElement) {
    canvas.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

const handleResize = () => {
  size.width = window.innerWidth;
  size.height = window.innerHeight;

  camera.aspect = size.width / size.height;
  camera.updateProjectionMatrix();

  renderer.setSize(size.width, size.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
};

window.addEventListener("resize", handleResize);

// Animation loop: update controls and render the scene
const animate = () => {
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(animate);
};

animate();
