import * as THREE from "three";
import { MeshSurfaceSampler } from "three/addons/math/MeshSurfaceSampler.js";

export default class Background extends THREE.Object3D {
  private readonly starCount = 1000;
  private readonly starColors = [
    0xA8C9FF,
    0xB9DFFF,
    0xD5E8FF,
    0xF5F4FF,
    0xD9DCE8,
    0xE8EEFF,
    0xFFF0D0,
    0xFFF2A6,
    0xFCEBD5,
    0xF8F5EB,
    0xFFD0DF,
    0xF2B5D0,
    0xFFE0E8,
    0xE8C8FF,
    0xD9C8FF,
    0xFDF1E5,
    0xE6F2FF,
    0xFFEBDA,
    0xF4E8FF,
    0xFFFFFF,
  ];

  constructor() {
    super();

    const background = new THREE.Mesh(
      new THREE.SphereGeometry(100),
      new THREE.MeshBasicMaterial({
        color: "black",
        side: THREE.BackSide,
      }),
    );

    const backgroundSampler = new MeshSurfaceSampler(background);
    backgroundSampler.build();

    const starGeometry = new THREE.IcosahedronGeometry(0.1, 0);
    const starMaterial = new THREE.MeshBasicMaterial({ color: "white" });
    const stars = new THREE.InstancedMesh(
      starGeometry,
      starMaterial,
      this.starCount,
    );
    const dummy = new THREE.Object3D();
    const tmpPosition = new THREE.Vector3();
    const color = new THREE.Color();

    for (let i = 0; i < this.starCount; i++) {
      backgroundSampler.sample(tmpPosition);
      dummy.position.set(tmpPosition.x, tmpPosition.y, tmpPosition.z);
      dummy.scale.setScalar(Math.random() * (3 - 0.1) + 0.1);

      dummy.updateMatrix();

      stars.setMatrixAt(i, dummy.matrix);
      stars.setColorAt(i, color.setHex(this.getRandomStarColor()));
    }

    stars.instanceMatrix.needsUpdate = true;
    stars.instanceColor!.needsUpdate = true;

    this.add(background, stars);
  }

  getRandomStarColor() {
    return this.starColors[Math.floor(Math.random() * this.starColors.length)];
  }
}
