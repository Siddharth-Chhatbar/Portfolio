/// <reference types="vite/client" />

declare module "virtual:photo-catalog" {
  const photos: readonly {
    file: string;
    width: number;
    height: number;
  }[];

  export default photos;
}
