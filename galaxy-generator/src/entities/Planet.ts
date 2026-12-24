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

  private planetGroup = new THREE.Group();
  private distanceFromSun: number | undefined;
  private orbitingSpeed: number | undefined;
  private orbittingPath: THREE.Mesh | undefined;

  constructor() {
    super();

    const planet = new THREE.Mesh(
      this.getRandomPlanetGeometry(),
      this.getRandomPlanetMaterial(),
    );

    this.userData.planetSize = planet.geometry.parameters.radius * 2;

    this.addRandomAddons();

    this.planetGroup.add(planet);
    this.add(this.planetGroup);
  }

  update(elapsed: number) {
    const distanceFromSun = this.distanceFromSun;
    let orbitingSpeed = this.orbitingSpeed;

    if (!orbitingSpeed || !distanceFromSun) {
      return;
    }

    orbitingSpeed /= 5;

    this.planetGroup.position.x = Math.cos(elapsed / orbitingSpeed) * distanceFromSun;
    this.planetGroup.position.z = -Math.sin(elapsed / orbitingSpeed) * distanceFromSun;
  }

  setDistanceFromSun(distance: number) {
    this.distanceFromSun = distance;

    const orbittingPath = new THREE.Mesh(
      new THREE.RingGeometry(distance, distance + .03, 128),
      new THREE.MeshBasicMaterial({
        side: THREE.DoubleSide,
        color: "#5e5e5e"
      })
    );
    orbittingPath.position.setScalar(0);
    orbittingPath.rotateX(Math.PI / 2)

    this.orbittingPath = orbittingPath;
    this.add(this.orbittingPath);
  }

  setOrbitingSpeed(speed: number) {
    this.orbitingSpeed = speed;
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

      this.planetGroup.add(t);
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
