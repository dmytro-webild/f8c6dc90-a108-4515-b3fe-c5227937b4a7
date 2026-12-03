/* eslint-disable @typescript-eslint/no-explicit-any */

declare module "matter-js" {
  const matter: any;
  export default matter;
  export const Body: any;
  export const Constraint: any;
  export const Engine: any;
  export const Render: any;
  export const Runner: any;
  export const Bodies: any;
  export const Composite: any;
  export const Mouse: any;
  export const MouseConstraint: any;
  export const Events: any;
  export const World: any;
  export const Sleeping: any;
}

declare namespace Matter {
  export type Body = any;
  export type Constraint = any;
  export type Composite = any;
}

declare module "maplibre-gl" {
  const maplibre: any;
  export const Map: any;
  export const Marker: any;
  export const setWorkerUrl: any;
  export type StyleSpecification = any;
  export type Map = any;
  export default maplibre;
}
