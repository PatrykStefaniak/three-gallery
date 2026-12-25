export interface ProjectDestroy {
  destroy(): void;
}

export type ProjectModule = {
  mount(container: HTMLElement): ProjectDestroy;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  video: string;
  load: () => Promise<ProjectModule>;
};

export type OpenProjectsFn = (project: Project) => Promise<void>