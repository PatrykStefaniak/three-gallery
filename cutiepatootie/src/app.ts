import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import Text from "./Text";
import { MeshSurfaceSampler } from "three/addons/math/MeshSurfaceSampler.js";

export function mount(container: HTMLElement) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("pink");

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
  });
  renderer.shadowMap.enabled = true;

  container.appendChild(renderer.domElement);

  const peperosGroup = new THREE.Group();
  const chocolateGeometry = new THREE.CapsuleGeometry(0.25, 10, 4, 20, 1);
  const chocolateMaterial = new THREE.MeshPhongMaterial({ color: "#713600" });
  const stickGeometry = new THREE.CapsuleGeometry(0.2, 5);
  const stickMaterial = new THREE.MeshLambertMaterial({ color: "#f8d388" });
  const chipGeometry = new THREE.ConeGeometry(0.1, 0.1, 3, 1);
  const chipMaterial = new THREE.MeshLambertMaterial({ color: "#3D240C" });

  const peperoBounds: THREE.Box3[] = [];
  const clearance = new THREE.Vector3(0.2, 0, 0.2);
  let rotationSeed = 1;

  for (let index = 0; index < 100; index++) {
    const peperoGroup = new THREE.Group();
    const chocolate = new THREE.Mesh(chocolateGeometry, chocolateMaterial);
    chocolate.position.setY(10);
    const sampler = new MeshSurfaceSampler(chocolate).build();
    const tempChipPosition = new THREE.Vector3();

    const stick = new THREE.Mesh(stickGeometry, stickMaterial);
    stick.position.setY(5);
    peperoGroup.add(chocolate, stick);

    if (index % 2 === 0) {
      for (let i = 0; i < 50; i++) {
        sampler.sample(tempChipPosition);
        const chip = new THREE.Mesh(chipGeometry, chipMaterial);
        chip.position.set(
          tempChipPosition.x,
          tempChipPosition.y,
          tempChipPosition.z,
        );
        chocolate.add(chip);
      }
    }

    let bounds = new THREE.Box3();
    let placed = false;

    for (let attempt = 0; attempt < 300; attempt++) {
      peperoGroup.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 5 + 40,
        (Math.random() - 0.5) * 20,
      );
      peperoGroup.rotation.set(
        (Math.random() - 0.5) * 0.24,
        Math.random() * Math.PI * 2,
        (Math.random() - 0.5) * 0.24,
      );
      peperoGroup.updateMatrixWorld(true);

      peperoGroup.userData.fallingSpeed = Math.max(Math.random(), 0.2);

      bounds = new THREE.Box3().setFromObject(peperoGroup);

      const paddedBounds = bounds.clone().expandByVector(clearance);
      if (
        !peperoBounds.some((otherBounds) =>
          paddedBounds.intersectsBox(otherBounds),
        )
      ) {
        placed = true;
        break;
      }
    }

    if (!placed) {
      continue;
    }

    peperosGroup.add(peperoGroup);
    peperoBounds.push(bounds);
  }

  scene.add(peperosGroup);

  const ambientLight = new THREE.AmbientLight();
  scene.add(ambientLight);

  const light = new THREE.DirectionalLight(0xffffff, 2);
  light.position.set(10, 10, 5);
  light.target.position.set(0, 10, 0);
  scene.add(light);

  // const helper = new THREE.DirectionalLightHelper(light, 2, 0xff0000);
  // scene.add(helper);

  const camera = new THREE.PerspectiveCamera(
    75,
    1,
    0.1,
    1000,
  );
  camera.position.set(0, 10, 20);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0, 5, 0);
  controls.update();

  const text = new Text(camera);
  scene.add(text);

  const clock = new THREE.Timer();
  setRotationSpeeds(rotationSeed);

  const observer = addResizeObserver(container, renderer, camera);

  renderer.setAnimationLoop(() => {
    clock.update();
    const delta = clock.getDelta();

    peperosGroup.children.forEach((pepero) => {
      const pos = pepero.position;
      const rotationSpeed: THREE.Vector3 = pepero.userData.rotationSpeed;

      pepero.rotation.x += rotationSpeed.x * delta;
      pepero.rotation.y += rotationSpeed.y * delta;
      pepero.rotation.z += rotationSpeed.z * delta;

      if (pos.y > -40) {
        pepero.position.y -= pepero.userData.fallingSpeed;
      } else {
        pepero.position.setY(50);
      }
    });

    controls.update();
    text.update(clock.getElapsed());
    renderer.render(scene, camera);
  });

  function setRotationSpeeds(seed: number) {
    const random = seededRandom(seed);

    peperosGroup.children.forEach((pepero) => {
      pepero.userData.rotationSpeed = new THREE.Vector3(
        (random() - 0.5) * 0.8,
        (random() - 0.5) * 0.8,
        (random() - 0.5) * 0.8,
      );
    });
  }

  function seededRandom(seed: number) {
    let value = seed;

    return () => {
      value = (value * 16807) % 2147483647;
      return (value - 1) / 2147483646;
    };
  }

  setInterval(() => {
    rotationSeed = (rotationSeed % 2147483646) + 1;
    setRotationSpeeds(rotationSeed);
  }, 3000);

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
