const canvas = document.getElementById("canvas");

const size = {
  height: window.innerHeight,
  width: window.innerWidth,
};

const scene = new THREE.Scene();
const group = new THREE.Group();
scene.add(group);

const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const mesh = new THREE.Mesh(geometry, material);

mesh.scale.set(2, 0.5, 0.5);
mesh.rotation.x = Math.PI * 0.25;
scene.add(mesh);

const mesh2 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0xff0000 }),
);
const mesh3 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0xff0000 }),
);
mesh2.position.x = -2;
mesh3.position.x = 2;
group.add(mesh2, mesh3);

group.position.y = 1;

const camera = new THREE.PerspectiveCamera(75, size.width / size.height);
camera.position.z = 3;
camera.position.x = 1;
scene.add(camera);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(size.width, size.height);
renderer.render(scene, camera);
