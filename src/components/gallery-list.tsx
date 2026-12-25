import type { OpenProjectsFn, Project } from "../types";
import "./gallery-list.css";

type GalleryListProps = {
  openProject: OpenProjectsFn;
}

const projects: Project[] = [
  {
    id: "rubiks-cube",
    title: "Rubik's Cube",
    description: "Exploring quaternion rotations.",
    thumbnail: "/thumbnails/rubiks-cube.webp",
    video: "/thumbnails/video-preview/rubiks-cube.webm",
    load: () => import("../../rubiks-cube/src/app"),
  },
  {
    id: "galaxy",
    title: "Galaxy Generator",
    description: "Random galaxy generator.",
    thumbnail: "/thumbnails/galaxy.webp",
    video: "/thumbnails/video-preview/galaxy.webm",
    load: () => import("../../galaxy-generator/src/app"),
  },
  {
    id: "shaders",
    title: "Shaders",
    description: "Experiments with GLSL.",
    thumbnail: "/thumbnails/shaders.webp",
    video: "/thumbnails/video-preview/shaders.webm",
    load: () => import("../../shaders-test/src/app"),
  },
  {
    id: "cutiepatootie",
    title: "Pepero day special",
    description: "A little infinite waterfall experiment for pepero day.",
    thumbnail: "/thumbnails/cutiepatootie.webp",
    video: "/thumbnails/video-preview/cutiepatootie.webm",
    load: () => import("../../cutiepatootie/src/app"),
  },
];

export function GalleryList({ openProject }: GalleryListProps) {
  return (
    <div className="gallery-list">
      {projects.map((project) => {
        return (
          <div
            key={project.id}
            className="gallery-item"
            onClick={() => openProject(project)}
          >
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
              <p className="gallery-item-description light-text">
                {project.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
