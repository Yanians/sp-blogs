
interface HotModule {
  accept(dep?: string, callback?: () => void): void;
  dispose(callback: () => void): void;
  addStatusHandler: (callback: (status: string) => void) => void;
  // optionally more HMR APIs
}

declare var module: {
  hot?: HotModule;
};

interface ImportMeta {
  hot?: {
    accept: (deps?: string | string[], callback?: () => void) => void;
    dispose?: (callback: () => void) => void;
  };
}