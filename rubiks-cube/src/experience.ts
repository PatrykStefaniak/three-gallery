import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import RubiksCube from "./RubiksCube";

export function mount(container: HTMLElement) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("black");

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
  });
  renderer.shadowMap.enabled = true;

  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight("#ffffff", 0.7);
  scene.add(ambientLight);

  const camera = new THREE.PerspectiveCamera(
    75,
    1,
    0.1,
    1000,
  );

  camera.position.set(0, 5, 5);

  const controls = new OrbitControls(camera, renderer.domElement);

  controls.target.set(0, 0, 0);
  controls.update();

  const observer = addResizeObserver(container, renderer, camera);

  const light = new THREE.DirectionalLight("white", 2);
  light.position.set(0, 5, 5);
  light.lookAt(new THREE.Vector3(0, 0, 0));

  scene.add(light);

  const rubiksCube = new RubiksCube();
  scene.add(rubiksCube);

  rubiksCube.addControlListeners();
  // rubiksCube.startRandomRotation();
  rubiksCube.initClassicRubiksCube();
  rubiksCube.setSmoothTurns(true);

  const timer = new THREE.Timer();

  renderer.setAnimationLoop(() => {
    timer.update();
    controls.update();
    renderer.render(scene, camera);

    rubiksCube.update();
  });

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
