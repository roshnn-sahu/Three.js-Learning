const canvas = document.getElementById("canvas");

const size = {
  height: window.innerHeight,
  width: window.innerWidth,
};

const scene = new THREE.Scene();
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

const camera = new THREE.PerspectiveCamera(75, size.width / size.height);
camera.position.z = 3;

scene.add(camera);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(size.width, size.height);
const clock = new THREE.Clock();

const FPS = () => {
  const elapsedTime = clock.getElapsedTime();

  cube.rotation.y = elapsedTime * 0.5;
  cube.rotation.z = elapsedTime * 0.5;

  renderer.render(scene, camera);
  window.requestAnimationFrame(FPS);
};

FPS();
