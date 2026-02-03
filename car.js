import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.155/build/three.module.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.155/examples/jsm/loaders/GLTFLoader.js";
import * as CANNON from "https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/dist/cannon-es.js";

const keys = {};
addEventListener("keydown",e=>keys[e.key]=true);
addEventListener("keyup",e=>keys[e.key]=false);

export class PlayerCar {
  constructor(scene, world){
    this.scene = scene;
    this.world = world;

    this.body = new CANNON.Body({
      mass:1200,
      shape:new CANNON.Box(new CANNON.Vec3(1,0.5,2)),
      position:new CANNON.Vec3(0,1,0)
    });
    world.addBody(this.body);

    const loader = new GLTFLoader();
    loader.load(
      "https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/VC/glTF/VC.gltf",
      g=>{
        this.mesh = g.scene;
        this.mesh.scale.set(1.2,1.2,1.2);
        this.mesh.traverse(m=>m.castShadow=true);
        scene.add(this.mesh);
      }
    );
  }

  update(){
    if(!this.mesh) return;

    if(keys.w) this.body.velocity.z -= 0.25;
    if(keys.s) this.body.velocity.z += 0.15;
    if(keys.a) this.body.angularVelocity.y += 0.05;
    if(keys.d) this.body.angularVelocity.y -= 0.05;

    this.mesh.position.copy(this.body.position);
    this.mesh.quaternion.copy(this.body.quaternion);
  }
}
