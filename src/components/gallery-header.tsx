import "./gallery-header.css";

export function GalleryHeader() {
  return (
    <section className="gallery-title-section">
      <div>
        <div>some cool thingy<canvas></canvas></div>
        <div>
          <div>Patryk Norbert Stefaniak</div>
          <div>Creative developer</div>
        </div>
        <div style={{ flex: 1 }}></div>
        <div>
          <div>Experiments (4)</div>
          <div>About</div>
        </div>
      </div>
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
