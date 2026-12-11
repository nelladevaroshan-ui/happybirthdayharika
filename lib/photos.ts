export interface PhotoItem {
  src: string;
  label: string;
  tags: string[];
}

/**
 * First gallery: "Every moment with you is precious"
 * Edit any `label` or `tags` array below to customize captions.
 */
export const GALLERY_ONE_PHOTOS: PhotoItem[] = [
  {
    src: "/photos/photo-01.jpg",
    label: "Looking like a dream ✨",
    tags: ["My princess", "Pure grace"],
  },
  {
    src: "/photos/photo-02.jpg",
    label: "Forever my favourite view ❤️",
    tags: ["Elegance", "Always yours"],
  },
  {
    src: "/photos/photo-03.jpg",
    label: "Butterflies & soft smiles 🦋",
    tags: ["My happiness", "Sweetest soul"],
  },
  {
    src: "/photos/photo-04.jpg",
    label: "That smile makes my whole day 🥹",
    tags: ["My peace", "Radiant"],
  },
  {
    src: "/photos/photo-05.jpg",
    label: "Pretty in wine & sunshine 🌹",
    tags: ["Gorgeous", "My heart"],
  },
  {
    src: "/photos/photo-06.jpg",
    label: "Blossoms & magic 🌸",
    tags: ["My angel", "Forever"],
  },
  {
    src: "/photos/photo-07.jpg",
    label: "Stealing my heart again 😘",
    tags: ["Cutie", "My everything"],
  },
  {
    src: "/photos/photo-08.jpg",
    label: "Just another day falling for you 🖤",
    tags: ["Timeless", "My favourite"],
  },
];

/**
 * Second gallery: "More of my favourite person"
 * Kept completely separate from Gallery 1 so card keys never clash.
 */
export const GALLERY_TWO_PHOTOS: PhotoItem[] = [
  {
    src: "/photos/photo-09.jpg",
    label: "Prayers, peace & us 🙏❤️",
    tags: ["Blessed together", "Our memory"],
  },
  {
    src: "/photos/photo-10.jpg",
    label: "Even shopping turns into a date 🛍️",
    tags: ["Us", "Little moments"],
  },
  {
    src: "/photos/photo-11.jpg",
    label: "Walking side by side 💫",
    tags: ["Forever us", "My home"],
  },
  {
    src: "/photos/photo-12.jpg",
    label: "Every trip is better with you ✈️",
    tags: ["My partner", "Joy"],
  },
  {
    src: "/photos/photo-13.jpg",
    label: "Under the open sky together ☁️❤️",
    tags: ["Always", "Soulmates"],
  },
  {
    src: "/photos/photo-14.jpg",
    label: "Your laugh is my favourite sound 🥹",
    tags: ["Pure love", "Coffee dates"],
  },
  {
    src: "/photos/photo-15.jpg",
    label: "My queen under the crown 👑❤️",
    tags: ["My princess", "Infinity"],
  },
];

export const ALL_PHOTOS: PhotoItem[] = [
  ...GALLERY_ONE_PHOTOS,
  ...GALLERY_TWO_PHOTOS,
];
