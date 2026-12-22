import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import Background from "./entities/Background";
import Sun from "./entities/Sun";
import Planets from "./entities/Planets";

export function mount(container: HTMLElement) {
  // const configurable = {
  //   orbitingSpeed: 1,
  // };

  const scene = new THREE.Scene();

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
  });
  renderer.shadowMap.enabled = true;

  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight("#008ec2", 0.2);
  scene.add(ambientLight);

  const camera = new THREE.PerspectiveCamera(
    75,
    1,
    0.1,
    1000,
  );
  const controls = new OrbitControls(camera, renderer.domElement);

  controls.target.set(0, 0, 0);
  controls.update();

  camera.position.set(0, 50, 50);

  const background = new Background();
  const sun = new Sun();
  const planets = new Planets();

  scene.add(background);
  scene.add(sun);
  scene.add(camera);
  scene.add(planets);

  const timer = new THREE.Timer();

  renderer.setAnimationLoop(() => {
    timer.update();
    controls.update();
    renderer.render(scene, camera);

    const elapsed = timer.getElapsed();

    planets.update(elapsed);
  });

  // container.querySelector("#speed")?.addEventListener("change", (value) => {
  //   configurable.orbitingSpeed = value;
  //   console.log(value);
  // });

  const observer = addResizeObserver(container, renderer, camera);

  return {
    destroy() {
      renderer.setAnimationLoop(null);
      controls.dispose();
      observer.disconnect();

      // Dispose geometries, materials and textures here.
      // Stop movement timers and remove event listeners.

      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

function addResizeObserver(
  container: HTMLElement,
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
) {
  const resize = () => {
    const { clientWidth, clientHeight } = container;

    if (!clientWidth || !clientHeight) {
      return;
    }

    renderer.setSize(clientWidth, clientHeight);

    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  return observer;
}
