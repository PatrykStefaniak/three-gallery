import { useEffect, useRef } from "react";
import "./gallery-header.css";

export function GalleryHeader() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }
  }, []);

  return (
    <section className="gallery-title-section">
      <div className="gallery-toolbar">
        <div>
          <canvas className="gallery-toolbar-knot" ref={canvasRef}></canvas>
        </div>
        <div>
          <div>Patryk Norbert Stefaniak</div>
          <div className="light-text gallery-toolbar-sub-text">
            Creative developer
          </div>
        </div>
        <div style={{ flex: 1 }}></div>
        <div className="gallery-toolbar-buttons">
          <button>Experiments (4)</button>
          <button>About</button>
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
