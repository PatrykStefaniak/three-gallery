import * as THREE from "three";
import { getRandomBelowX, getRandomFromRange } from "../utils/common";
import planetFragment from "../shaders/planets.frag?raw";
import planetVert from "../shaders/planets.vert?raw";

export default class Planet extends THREE.Group {
  private planetColors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#FFA07A",
    "#9B59B6",
    "#2ECC71",
    "#F1C40F",
    "#E67E22",
    "#3498DB",
    "#E84393",
    "#6C5CE7",
    "#00B894",
    "#D63031",
    "#0984E3",
    "#FDCB6E",
    "#A29BFE",
    "#55EFC4",
    "#FAB1A0",
    "#636E72",
    "#FD79A8",
  ];

  planet;
  orbittingPath;

  constructor() {
    super();

    const planet = new THREE.Mesh(
      this.getRandomPlanetGeometry(),
      this.getRandomPlanetMaterial(),
    );

    const orbittingPath = new THREE.Mesh(
      new THREE.RingGeometry(),
      new THREE.MeshBasicMaterial()
    );
    orbittingPath.position.setScalar(0);
    this.add(orbittingPath);

    this.userData.planetSize = planet.geometry.parameters.radius * 2;

    this.add(planet);

    this.addRandomAddons();

    this.planet = planet;
    this.orbittingPath = orbittingPath;
  }

  update(elapsed: number) {
    const distanceFromSun = this.userData.distanceFromSun;
    const orbitingSpeed = this.userData.orbitingSpeed / 5;

    this.planet.position.x = Math.cos(elapsed / orbitingSpeed) * distanceFromSun;
    this.planet.position.z = -Math.sin(elapsed / orbitingSpeed) * distanceFromSun;
  }

  // private getOrbittingPattern() {

  // }

  private addRandomAddons() {
    let r = Math.random();

    if (r > .9) {
      const t = new THREE.Mesh(
        new THREE.RingGeometry(2, 2.3),
        new THREE.MeshBasicMaterial({
          color: "#D4AF37",
          side: THREE.DoubleSide
        }),
      );

      t.rotation.x += 5;

      this.add(t);
    }
  }

  private getRandomPlanetMaterial() {
    let r = Math.random();

    if (r > 0) {
      return new THREE.MeshStandardMaterial({
        color: this.planetColors[getRandomBelowX(this.planetColors.length)],
      });
    } else {
      return new THREE.ShaderMaterial({
        fragmentShader: planetFragment,
        vertexShader: planetVert,
        uniforms: {
          randomSeed: { value: getRandomFromRange(1, 10) },
        },
      })
    }
  }

  private getRandomPlanetGeometry() {
    return new THREE.SphereGeometry(getRandomFromRange(0.25, 1.25), 32, 32);
  }
}
