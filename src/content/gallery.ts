// Photos on /gallery, in display order. `span` sets the tile size on large
// screens; the spans add up to whole rows of four (the grid also uses dense
// flow so a future change cannot leave a hole).
export type Photo = {
  src: string;
  span: string;
  alt: string;
  caption: string;
};

export const galleryPhotos: Photo[] = [
  {
    src: "/images/gallery/g6-san-seated.jpg",
    span: "lg:col-span-2 lg:row-span-2",
    alt: "Chief Gadzama in Senior Advocate robes",
    caption: "In the ceremonial robes of a Senior Advocate.",
  },
  {
    src: "/images/gallery/g2-robe.jpg",
    span: "",
    alt: "Chief Gadzama in Senior Advocate silk robes and wig",
    caption: "Robed in the silk of a Senior Advocate of Nigeria.",
  },
  {
    src: "/images/gallery/g8-profile.jpg",
    span: "",
    alt: "Chief Gadzama in barrister's robe, profile portrait",
    caption: "A profile portrait in barrister's robes.",
  },
  {
    src: "/images/gallery/g3-bookshelf.jpg",
    span: "lg:col-span-2",
    alt: "Chief Gadzama in chambers with law reports",
    caption: "At work in chambers, among the law reports.",
  },
  {
    src: "/images/gallery/g7-san-robes.jpg",
    span: "",
    alt: "Chief Gadzama in barrister's robe and wig",
    caption: "Robed and bewigged for court.",
  },
  {
    src: "/images/gallery/g11-san-studio.jpg",
    span: "lg:row-span-2",
    alt: "Chief Gadzama in full Senior Advocate ceremonial robes",
    caption: "Full ceremonial dress of a Senior Advocate of Nigeria.",
  },
  {
    src: "/images/gallery/g10-suit.jpg",
    span: "",
    alt: "Chief Gadzama portrait in suit",
    caption: "A study in counsel.",
  },
  {
    src: "/images/gallery/g4-casual.jpg",
    span: "",
    alt: "Chief Gadzama",
    caption: "A candid moment.",
  },
  {
    src: "/images/gallery/g9-desk.jpg",
    span: "lg:col-span-2",
    alt: "Chief Gadzama in chambers",
    caption: "In his chambers.",
  },
  {
    src: "/images/gallery/g12-chancellor.jpg",
    span: "lg:col-span-2",
    alt: "Chief Gadzama as Chancellor, Newgate University, Minna",
    caption: "As Chancellor of Newgate University, Minna.",
  },
  {
    src: "/images/gallery/g5.jpg",
    span: "",
    alt: "Chief Gadzama portrait",
    caption: "Portrait of Chief Gadzama, OFR, SAN.",
  },
  {
    src: "/images/gallery/g13-academic.jpg",
    span: "lg:col-span-2",
    alt: "Chief Gadzama in academic robes",
    caption: "In academic robes among fellow scholars.",
  },
];

export const galleryPhotoCount = galleryPhotos.length;
