/// <reference types="vite/client" />

declare module "virtual:photo-catalog" {
  const photos: readonly {
    file: string;
    details: string[];
    width: number;
    height: number;
  }[];

  export default photos;
}
