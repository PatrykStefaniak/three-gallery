import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Background from "./background";

interface ProjectDestroy {
  destroy(): void;
}

type ProjectModule = {
  mount(container: HTMLElement): ProjectDestroy;
};

type Project = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  video: string;
  load: () => Promise<ProjectModule>;
};

const projects: Project[] = [
  {
    id: "rubiks-cube",
    title: "Rubik's Cube",
    description: "Exploring quaternion rotations.",
    thumbnail: "/thumbnails/rubiks-cube.webp",
    video: "/thumbnails/video-preview/rubiks-cube.webm",
    load: () => import("../rubiks-cube/src/app"),
  },
  {
    id: "galaxy",
    title: "Galaxy Generator",
    description: "Random galaxy generator.",
    thumbnail: "/thumbnails/galaxy.webp",
    video: "/thumbnails/video-preview/galaxy.webm",
    load: () => import("../galaxy-generator/src/app"),
  },
  {
    id: "shaders",
    title: "Shaders",
    description: "Experiments with GLSL.",
    thumbnail: "/thumbnails/shaders.webp",
    video: "/thumbnails/video-preview/shaders.webm",
    load: () => import("../shaders-test/src/app"),
  },
  {
    id: "cutiepatootie",
    title: "Pepero day special",
    description: "A little infinite waterfall experiment for pepero day.",
    thumbnail: "/thumbnails/cutiepatootie.webp",
    video: "/thumbnails/video-preview/cutiepatootie.webm",
    load: () => import("../cutiepatootie/src/app"),
  },
];

const GRID_SIZE = new Array(12).fill(null);

function ThreeGallery() {
  const [hideProject, setHideExperience] = useState(true);
  const [hideGallery, setHideGallery] = useState(false);
  const [doShowAnimation, setDoShowAnimation] = useState(true);
  const [active, setActive] = useState<null | ProjectDestroy>();
  const animationContainerRef = useRef<HTMLDivElement | null>(null);

  const openProject = async (project: Project) => {
    const { mount } = await project.load();

    active?.destroy();

    setActive(mount(document.querySelector(".project")!));

    switchViewWithAnimation().then(() => {
      setHideGallery(true);
      setHideExperience(false);
    });
  };

  const closeProject = () => {
    switchViewWithAnimation().then(() => {
      setHideGallery(false);
      setHideExperience(true);
      active?.destroy();
      setActive(null);
    });
  };

  const switchViewWithAnimation = () => {
    return new Promise<void>((resolve) => {
      setDoShowAnimation(false);

      const listener = (e: AnimationEvent) => {
        const target = e.target;

        if (!(target instanceof HTMLElement)) {
          return;
        }

        if (
          target.style.getPropertyValue("--x") !== "0" ||
          target.style.getPropertyValue("--y") !== "0"
        ) {
          return;
        }

        setDoShowAnimation(true);

        animationContainerRef.current?.removeEventListener(
          "animationend",
          listener,
        );

        resolve();
      };

      animationContainerRef.current?.addEventListener("animationend", listener);
    });
  };

  useEffect(() => {
    if (hideProject) {
      return;
    }

    const escListener = (e: KeyboardEvent) => {
      if (e.code === "Escape") {
        closeProject();
      }
    }

    window.addEventListener("keyup", escListener)

    return () => {
      window.removeEventListener("keyup", escListener)
    }
  }, [hideProject])

  return (
    <div id="app">
      <Background />
      <div className={`gallery ${hideGallery ? "hidden" : ""}`}>
        <section className="gallery-title-section">
          <h1>
            Ideas made <span>real.</span>
          </h1>
          <div className="gallery-description">
            <p className="gallery-description-left light-text">
              A collection of experiments at the intersection of code,<br/>design, and a little bit of imagination.
            </p>
            <div className="gallery-description-right">
              <p>INDEPENDENT EXPLORATIONS</p>
              <p className="light-text">THREE.JS / WEBGL / CREATIVE CODING</p>
            </div>
          </div>
        </section>
        <div className="gallery-list">
        {projects.map((project) => {
          return (
            <div key={project.id} className="gallery-item" onClick={() => openProject(project)}>
              <div className="gallery-item-image-container">
                <video
                  muted
                  playsInline
                  preload="none"
                  poster={project.thumbnail}
                  onMouseEnter={({ currentTarget: video }) => {
                    video.currentTime = 0;
                    video.play().catch(() => {});
                  }}
                  onMouseLeave={({ currentTarget: video }) => {
                    video.pause();
                    video.currentTime = 0;
                  }}
                >
                  <source src={project.video} type="video/webm" />
                </video>
              </div>
              <div className="gallery-item-text-container">
                <h3>{project.title}</h3>
                <p className="gallery-item-description light-text">{project.description}</p>
              </div>
            </div>
          );
        })}
        </div>
      </div>
      <div className={`project ${hideProject ? "hidden" : ""}`}>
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
            <div className="project-toolbar-esc">
              ESC
            </div>
            <button onClick={closeProject} className="close-project-button">
              <img src="/x.svg" />
            </button>
          </div>
        </div>
      </div>
      <div
        ref={animationContainerRef}
        className={`animation-container ${doShowAnimation ? "project-list-show" : "project-list-hide"}`}
      >
        {GRID_SIZE.map((_, i) =>
          GRID_SIZE.map((_, j) => (
            <div
              key={`${i}-${j}`}
              style={{ "--x": j, "--y": i } as React.CSSProperties}
            />
          )),
        )}
      </div>
    </div>
  );
}

createRoot(document.body).render(<ThreeGallery />);
