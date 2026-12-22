import { useEffect, useRef } from "react";
import * as THREE from "three";
// import { OrbitControls } from "three/addons/controls/OrbitControls.js";

function addResizeListener(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
) {
  const resize = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    renderer.setSize(width, height);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  window.addEventListener("resize", resize);
  resize();

  return () => {
    window.removeEventListener("resize", resize);
  };
}

export default function Background() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      canvas: canvasRef.current,
    });
    scene.background = new THREE.Color("#050709");
    scene.fog = new THREE.FogExp2("#050709", 0.0015);

    const ambientLight = new THREE.AmbientLight("#ffffff", 1);
    scene.add(ambientLight);

    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.set(0, 70, 0);
    camera.lookAt(100, 30, 0);

    const resizeCleanup = addResizeListener(renderer, camera);

    const timer = new THREE.Timer();

    const vertices = [];
    for (let i = 0; i < 1000; i++) {
      for (let j = 0; j < 1000; j++) {
        vertices.push(10 * (i - 500), 0, 10 * (j - 500));
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3),
    );
    const material = new THREE.PointsMaterial({ color: "#00E5F5" });
    const points = new THREE.Points(geometry, material);
    points.rotateY(Math.PI / 2);
    scene.add(points);
  // const controls = new OrbitControls(camera, renderer.domElement);

  // controls.target.set(0, 0, 0);
  // controls.update();

    const worldY = new THREE.Vector3(0, 1, 0);

    renderer.setAnimationLoop(() => {
    // controls.update();
      camera.rotateOnWorldAxis(worldY, THREE.MathUtils.degToRad(.02));
      timer.update();
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      resizeCleanup();

      renderer.dispose();
      renderer.domElement.remove();
      timer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef}></canvas>;
}
