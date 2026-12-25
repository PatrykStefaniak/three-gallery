import "./about-modal.css";

type AboutModalProps = {
  showAbout: boolean;
  closeModal: () => void;
};

export function AboutModal({ showAbout, closeModal }: AboutModalProps) {
  return (
    <div className={`about-modal-overlay ${showAbout ? "" : "hidden"}`}>
      <div className="about-modal">
        <div className="about-modal-close-container">
          <button onClick={closeModal} className="close-project-button">
            <img src="/x.svg" />
          </button>
        </div>
        <div className="about-modal-person light-text">
          The person behind the ideas
        </div>
        <div className="about-modal-name">Patryk Norbert Stefaniak</div>
        <div className="about-modal-description light-text">
          A space to showcase small Three.js projects and experiments. Ever
          since I've learned about 3D web development I became hooked on it, and
          wanted to learn it. This is a visualisation of my Three.js adventures
          and learning process!
        </div>
      </div>
    </div>
  );
}
