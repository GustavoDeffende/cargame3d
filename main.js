import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.155/build/three.module.js";
import { World } from "./physics.js";
import { PlayerCar } from "./car.js";

let scene, camera, renderer;
let world, player;

document.getElementById("start").onclick = init;

function init() {
  menu.style.display = "none";
  hud.style.display = "block";

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87ceeb);

  camera = new THREE.PerspectiveCamera(70, innerWidth/innerHeight, 0.1, 5000);
  renderer = new THREE.WebGLRenderer({ antialias:true });
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  document.body.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xffffff,0.4));
  const sun = new THREE.DirectionalLight(0xffffff,1.2);
  sun.position.set(100,200,100);
  sun.castShadow = true;
  scene.add(sun);

  world = new World(scene);
  player = new PlayerCar(scene, world.world);

  animate();
}

function animate() {
  requestAnimationFrame(animate);
  world.update();
  player.update();

  camera.position.set(
    player.mesh.position.x,
    player.mesh.position.y + 6,
    player.mesh.position.z + 12
  );
  camera.lookAt(player.mesh.position);

  speed.innerText = Math.abs(player.body.velocity.z).toFixed(1);
  renderer.render(scene, camera);
}
