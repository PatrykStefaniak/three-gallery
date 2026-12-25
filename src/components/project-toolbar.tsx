import "./project-toolbar.css";

type ProjectToolbarProps = {
  closeProject: () => void;
};

export function ProjectToolbar({closeProject}: ProjectToolbarProps) {
  return (
    <div className="project-toolbar">
      <div className="project-toolbar-left">
        <button onClick={closeProject}>
          <img src="/arrow-left.svg" />
          Back to projects
        </button>
      </div>
      <div className="project-toolbar-middle light-text">
        PATRYK N STEFANIAK / EXPERIMENT 01
      </div>
      <div className="project-toolbar-right">
        <div className="project-toolbar-esc">ESC</div>
        <button onClick={closeProject} className="close-project-button">
          <img src="/x.svg" />
        </button>
      </div>
    </div>
  );
}
