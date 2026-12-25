import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Background from "./background";
import { GalleryHeader } from "./components/gallery-header";
import type { OpenProjectsFn, Project, ProjectDestroy } from "./types";
import { GalleryList } from "./components/gallery-list";
import { ProjectToolbar } from "./components/project-toolbar";
import { AnimationGrid } from "./components/animation-grid";
import { AboutModal } from "./components/about-modal";

function ThreeGallery() {
  const [hideProject, setHideExperience] = useState(true);
  const [hideGallery, setHideGallery] = useState(false);
  const [doShowAnimation, setDoShowAnimation] = useState(true);
  const [active, setActive] = useState<null | ProjectDestroy>();
  const animationContainerRef = useRef<HTMLDivElement | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  const openProject: OpenProjectsFn = useCallback(async (project: Project) => {
    const { mount } = await project.load();

    active?.destroy();

    setActive(mount(document.querySelector(".project")!));

    switchViewWithAnimation().then(() => {
      setHideGallery(true);
      setHideExperience(false);
    });
  }, []);

  const closeProject = useCallback(() => {
    switchViewWithAnimation().then(() => {
      setHideGallery(false);
      setHideExperience(true);
      active?.destroy();
      setActive(null);
    });
  }, [active]);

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
    };

    window.addEventListener("keyup", escListener);

    return () => {
      window.removeEventListener("keyup", escListener);
    };
  }, [hideProject]);

  useEffect(() => {
    showAbout
      ? document.body.classList.add("disable-page")
      : document.body.classList.remove("disable-page");
  }, [showAbout]);

  return (
    <div id="app">
      <Background />
      <div className={`gallery ${hideGallery ? "hidden" : ""}`}>
        <GalleryHeader onAboutClick={() => {setShowAbout(true)}} />
        <GalleryList openProject={openProject} />
      </div>
      <div className={`project ${hideProject ? "hidden" : ""}`}>
        <ProjectToolbar closeProject={closeProject} />
      </div>
      <div
        ref={animationContainerRef}
        className={`animation-container ${doShowAnimation ? "project-list-show" : "project-list-hide"}`}
      >
        <AnimationGrid />
      </div>
      <AboutModal
        showAbout={showAbout}
        closeModal={() => {
          setShowAbout(false);
        }}
      />
    </div>
  );
}

createRoot(document.body).render(<ThreeGallery />);
