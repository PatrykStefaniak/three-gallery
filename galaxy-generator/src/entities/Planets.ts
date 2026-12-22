import * as THREE from "three";
import Planet from "./Planet";

export default class Planets extends THREE.Object3D {
  private planets = new THREE.Group();

  constructor() {
    super();

    let prevPlanetDistance = 0;

    for (let i = 0; i < 10; i++) {
      const planet = new Planet();

      let minDistance: number;

      if (prevPlanetDistance) {
        minDistance = prevPlanetDistance + 3 + planet.userData.planetSize;
      } else {
        minDistance = 5;
      }

      const maxDistance = minDistance + 4;

      const distance =
        Math.random() * (maxDistance - minDistance) + minDistance;

      planet.userData.orbitingSpeed = (Math.random() * (60 - 40) + 40) * i;
      planet.userData.distanceFromSun = distance;
      prevPlanetDistance = distance;

      this.planets.add(planet);
    }

    this.add(this.planets);
  }

  update(elapsed: number) {
    (this.planets.children as Planet[]).forEach((planet) => planet.update(elapsed));
  }
}
