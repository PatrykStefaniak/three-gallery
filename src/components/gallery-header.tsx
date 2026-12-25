import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./gallery-header.css";

type GalleryHeaderProps = {
  onAboutClick: () => void;
};

export function GalleryHeader({ onAboutClick }: GalleryHeaderProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    const scene = new THREE.Scene();

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      canvas: canvasRef.current,
      alpha: true,
    });

    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight;

    renderer.setSize(width, height, false);

    renderer.setClearColor("#000000", 0);

    const light = new THREE.DirectionalLight("#ffffff", 1);
    light.lookAt(0, 0, 0);
    light.position.setZ(25);
    scene.add(light);

    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    camera.position.setZ(25);
    camera.lookAt(0, 0, 0);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(9, 1.5, 500, 11, 1, 6),
      new THREE.MeshPhongMaterial({
        color: "#00E5F5",
        emissive: "#51f3ff",
        emissiveIntensity: 0.8,
        wireframe: true,
        transparent: true,
        opacity: 0.6,
      }),
    );
    scene.add(knot);

    renderer.setAnimationLoop(() => {
      knot.rotateY(THREE.MathUtils.degToRad(0.1));
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  const onIdeasClick = () => {
    document
      .querySelector(".gallery-list")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="gallery-title-section">
      <div className="gallery-toolbar">
        <div>
          <canvas className="gallery-toolbar-knot" ref={canvasRef}></canvas>
        </div>
        <div className="gallery-toolbar-text">
          <div>Patryk Norbert Stefaniak</div>
          <div className="light-text gallery-toolbar-sub-text">
            Creative developer
          </div>
        </div>
        <div style={{ flex: 1 }}></div>
        <div className="gallery-toolbar-buttons">
          <button onClick={onIdeasClick}>
            Ideas<span className="light-text">04</span>
          </button>
          <button onClick={onAboutClick}>About</button>
        </div>
      </div>
      <div className="galley-separator"></div>
      <h1>
        Ideas made <span>real.</span>
      </h1>
      <div className="gallery-description">
        <p className="gallery-description-left light-text">
          A collection of experiments at the intersection of code,
          <br />
          design, and a little bit of imagination.
        </p>
        <div className="gallery-description-right">
          <p>INDEPENDENT EXPLORATIONS</p>
          <p className="light-text">THREE.JS / WEBGL / CREATIVE CODING</p>
        </div>
      </div>
    </section>
  );
}
