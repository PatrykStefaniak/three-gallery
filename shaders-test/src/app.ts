import * as THREE from "three";
import vertexShader from "./shaders/vertex.ts";
import fragmentShader from "./shaders/fragment.ts";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";

export function mount(container: HTMLElement) {
  const scene = new THREE.Scene();

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
  });

  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(
    75,
    1,
    0.1,
    1000,
  );
  camera.position.set(0, 0, 3);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.update();

  const composer = new EffectComposer(renderer);
  composer.renderTarget1.samples = 4;
  composer.renderTarget2.samples = 4;
  composer.addPass(new RenderPass(scene, camera));

  const resolution = new THREE.Vector2(container.clientWidth, container.clientHeight);
  const bloomPass = new UnrealBloomPass(resolution, 0.1, 0.1, 1.01);
  composer.addPass(bloomPass);

  const shaderMaterial = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    side: THREE.DoubleSide,
    // wireframe: true,
    uniforms: {
      uTime: { value: 0 },
    },
  });
  const torus = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.3, 1000, 1000),
    shaderMaterial,
  );

  scene.add(torus);
  const timer = new THREE.Timer();

  const observer = addResizeObserver(container, renderer, composer, camera);

  renderer.setAnimationLoop(() => {
    timer.update();
    controls.update();

    shaderMaterial.uniforms.uTime.value = timer.getElapsed();

    composer.render();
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
  composer: EffectComposer,
  camera: THREE.PerspectiveCamera,
) {
  const resize = () => {
    const { clientWidth, clientHeight } = container;

    if (!clientWidth || !clientHeight) {
      return;
    }

    renderer.setSize(clientWidth, clientHeight);
    composer.setSize(clientWidth, clientHeight);

    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  };

  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  return observer;
}
