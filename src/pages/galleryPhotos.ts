import droppedPhotos from "virtual:photo-catalog";

type CuratedPhoto = {
  id: string;
  height: number;
  alt: string;
};

const curatedRows: readonly (readonly CuratedPhoto[])[] = [
  [
    {
      id: "dscf1062",
      height: 709,
      alt: "Two people walk through a sunlit passage, one holding a white umbrella.",
    },
  ],
  [
    {
      id: "dscf1101",
      height: 2880,
      alt: "A narrow sloping street framed by buildings and greenery.",
    },
    {
      id: "dscf1114",
      height: 1280,
      alt: "A train blurs past behind sunlit greenery.",
    },
  ],
  [
    {
      id: "dscf1075",
      height: 709,
      alt: "A cyclist passes red and white vending machines.",
    },
  ],
  [
    {
      id: "dscf1176",
      height: 709,
      alt: "A white pickup carries red motorcycles past a bright blue building.",
    },
  ],
  [
    {
      id: "dscf0682",
      height: 709,
      alt: "A person sits near a lit tree and a large planter outside a storefront.",
    },
  ],
  [
    {
      id: "dscf1089",
      height: 709,
      alt: "A person walks away along a narrow lane beside wooden buildings.",
    },
  ],
  [
    {
      id: "dscf1243",
      height: 1280,
      alt: "Pedestrians gather beside a traditional corner building in black and white.",
    },
    {
      id: "dscf1104",
      height: 2880,
      alt: "A stone lane descends between shaded buildings toward blue water.",
    },
  ],
  [
    {
      id: "dscf1209",
      height: 709,
      alt: "A lone pedestrian crosses a patch of sunlight on a quiet shopping street.",
    },
  ],
  [
    {
      id: "dscf1241",
      height: 709,
      alt: "A bicycle leans against a brick wall along a pedestrian street in black and white.",
    },
    {
      id: "dscf1252",
      height: 709,
      alt: "Strong shadows cross a narrow passage beside a tiled wall in black and white.",
    },
  ],
  [
    {
      id: "dscf1131",
      height: 709,
      alt: "Layered hills and islands surround a bay in black and white.",
    },
  ],
  [
    {
      id: "dscf1152",
      height: 2881,
      alt: "A cluster of houses sits among green wooded hills.",
    },
    {
      id: "dscf1329",
      height: 1280,
      alt: "A pink and orange sunset reflects on the water behind a low island.",
    },
  ],
  [
    {
      id: "dscf1282",
      height: 709,
      alt: "Waterfront buildings sit beside a blue bay under summer clouds.",
    },
  ],
  [
    {
      id: "dscf1322",
      height: 1280,
      alt: "Dark posts rise from rippling water with pink reflections.",
    },
    {
      id: "dscf1203",
      height: 2881,
      alt: "A single streetlamp lights a harbor wall at night in black and white.",
    },
  ],
  [
    {
      id: "dscf1311",
      height: 709,
      alt: "Small islands sit in still water beneath a muted evening sky.",
    },
  ],
];

const base = import.meta.env.BASE_URL;
const optimizedBase = `${base}photography/`;

export type GalleryPhoto = {
  id: string;
  full: string;
  details: string[];
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
};

const addedRows: GalleryPhoto[][] = [];
let pending: GalleryPhoto[] = [];
for (const { file, width, height, details } of droppedPhotos) {
  const src = `${base}photos/${encodeURIComponent(file)}`;
  const photo = {
    id: file,
    src,
    full: src,
    details,
    width,
    height,
    alt:
      file
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]+/g, " ")
        .trim() || "Photo",
  };
  if (width / height >= 2.1) {
    if (pending.length) addedRows.push(pending);
    pending = [];
    addedRows.push([photo]);
  } else {
    pending.push(photo);
    if (pending.length === 2) {
      addedRows.push(pending);
      pending = [];
    }
  }
}
if (pending.length) addedRows.push(pending);

export const galleryRows: readonly (readonly GalleryPhoto[])[] = [
  ...curatedRows.map((row) =>
    row.map(({ id, height, alt }) => ({
      id,
      details: [],
      full: `${optimizedBase}${id}-1920.webp`,
      src: `${optimizedBase}${id}-960.webp`,
      srcSet: `${optimizedBase}${id}-960.webp 960w, ${optimizedBase}${id}-1920.webp 1920w`,
      width: 1920,
      height,
      alt,
    })),
  ),
  ...addedRows,
];

export const galleryPhotos = galleryRows.flat();

export function photoSearch(id: string) {
  return "?" + new URLSearchParams({ photo: id });
}
