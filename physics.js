import * as CANNON from "https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/dist/cannon-es.js";

export class World {
  constructor(scene){
    this.world = new CANNON.World({ gravity:new CANNON.Vec3(0,-9.82,0) });

    const ground = new CANNON.Body({
      type:CANNON.Body.STATIC,
      shape:new CANNON.Plane()
    });
    ground.quaternion.setFromEuler(-Math.PI/2,0,0);
    this.world.addBody(ground);
  }

  update(){
    this.world.step(1/60);
  }
}
