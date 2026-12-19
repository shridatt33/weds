export interface WeddingPhoto {
  id: string;
  file: string;
  thumb: string;
  full: string;
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape';
  title: string;
  caption: string;
}

/**
 * Complete catalog of all 15 actual couple photographs found in `photos/`.
 * Optimized copies are served from `/photos/thumbs/` (gallery lazy load) and
 * `/photos/full/` (hero & lightbox high-resolution view). Originals stay untouched.
 */
export const weddingPhotos: WeddingPhoto[] = [
  {
    id: 'DSC09872',
    file: 'DSC09872.jpg',
    thumb: '/photos/thumbs/DSC09872.jpg',
    full: '/photos/full/DSC09872.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Shower of Rose Petals',
    caption: 'A joyful twirl framed by falling crimson petals and luminous laughter.',
  },
  {
    id: 'DSC09822',
    file: 'DSC09822.jpg',
    thumb: '/photos/thumbs/DSC09822.jpg',
    full: '/photos/full/DSC09822.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Hand in Hand',
    caption: 'Stepping into forever, smiling side by side with hands intertwined.',
  },
  {
    id: 'DSC09825',
    file: 'DSC09825.jpg',
    thumb: '/photos/thumbs/DSC09825.jpg',
    full: '/photos/full/DSC09825.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Unspoken Promise',
    caption: 'Quiet glances that say everything words never could.',
  },
  {
    id: 'DSC09834',
    file: 'DSC09834.jpg',
    thumb: '/photos/thumbs/DSC09834.jpg',
    full: '/photos/full/DSC09834.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Stillness Together',
    caption: 'Eyes gently closed, soaking in the quiet comfort of each other.',
  },
  {
    id: 'DSC09838',
    file: 'DSC09838.jpg',
    thumb: '/photos/thumbs/DSC09838.jpg',
    full: '/photos/full/DSC09838.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Warm Embrace',
    caption: 'Bright smiles and gentle assurance wrapped in timeless tradition.',
  },
  {
    id: 'DSC09839',
    file: 'DSC09839.jpg',
    thumb: '/photos/thumbs/DSC09839.jpg',
    full: '/photos/full/DSC09839.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Two Hearts Aligned',
    caption: 'Forehead to forehead — calm, tender, and deeply connected.',
  },
  {
    id: 'DSC09848',
    file: 'DSC09848.jpg',
    thumb: '/photos/thumbs/DSC09848.jpg',
    full: '/photos/full/DSC09848.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Walk Into Forever',
    caption: 'Barefoot along a quiet garden path, looking only at each other.',
  },
  {
    id: 'DSC09850',
    file: 'DSC09850.jpg',
    thumb: '/photos/thumbs/DSC09850.jpg',
    full: '/photos/full/DSC09850.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Every Step Together',
    caption: 'Every winding path feels lighter when walked side by side.',
  },
  {
    id: 'DSC09853',
    file: 'DSC09853.jpg',
    thumb: '/photos/thumbs/DSC09853.jpg',
    full: '/photos/full/DSC09853.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Grace & Tenderness',
    caption: 'A fleeting moment suspended in warmth, devotion, and quiet joy.',
  },
  {
    id: 'DSC09860',
    file: 'DSC09860.jpg',
    thumb: '/photos/thumbs/DSC09860.jpg',
    full: '/photos/full/DSC09860.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Little Acts of Love',
    caption: 'It is always the gentle, unhurried gestures that stay forever.',
  },
  {
    id: 'DSC09904',
    file: 'DSC09904.jpg',
    thumb: '/photos/thumbs/DSC09904.jpg',
    full: '/photos/full/DSC09904.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Timeless Monochrome',
    caption: 'Classic heritage stonework and an everlasting quiet happiness.',
  },
  {
    id: 'DSC09920',
    file: 'DSC09920.jpg',
    thumb: '/photos/thumbs/DSC09920.jpg',
    full: '/photos/full/DSC09920.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Rest Upon My Shoulder',
    caption: 'Resting gently together amidst heritage steps and rose petals.',
  },
  {
    id: 'DSC09921',
    file: 'DSC09921.jpg',
    thumb: '/photos/thumbs/DSC09921.jpg',
    full: '/photos/full/DSC09921.jpg',
    width: 7008,
    height: 4672,
    orientation: 'landscape',
    title: 'The Golden Anklet',
    caption: 'A treasured traditional moment — gleaming gold anklets and blushing smiles.',
  },
  {
    id: 'DSC09924',
    file: 'DSC09924.jpg',
    thumb: '/photos/thumbs/DSC09924.jpg',
    full: '/photos/full/DSC09924.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Woven in Gold',
    caption: 'Gold filigree, woven silk borders, and crimson petals at rest.',
  },
  {
    id: 'DSC09929',
    file: 'DSC09929.jpg',
    thumb: '/photos/thumbs/DSC09929.jpg',
    full: '/photos/full/DSC09929.jpg',
    width: 4672,
    height: 7008,
    orientation: 'portrait',
    title: 'Carried in Love',
    caption: 'Lifted effortlessly off the ground on a petal-strewn pathway.',
  },
];

export const getPhotoById = (id: string): WeddingPhoto => {
  const found = weddingPhotos.find((p) => p.id === id);
  if (!found) {
    return weddingPhotos[0];
  }
  return found;
};
