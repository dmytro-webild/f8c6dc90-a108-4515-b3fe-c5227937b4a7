declare module "*.css";
declare module "*.svg";
declare module "*.png";
declare module "matter-js";
declare module "maplibre-gl";

declare global {
  interface Window {
    __getVisualEditScript?: () => string
    __webildEditorInitialized?: boolean
  }
}

export {}
