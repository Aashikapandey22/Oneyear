import { availableImages, availableVideos } from 'virtual:asset-manifest'

/**
 * Official character & cursor assets.
 * - `our-bitmoji.webp` is intentionally reserved as a placeholder until provided.
 * - `us-cursor.webp` uses the exact uploaded Roblox couple artwork on a transparent canvas.
 */
export const CHARACTER_ASSETS = {
  bitmoji: {
    filename: 'our-bitmoji.webp',
    src: '/images/our-bitmoji.webp',
    exists: availableImages.has('our-bitmoji.webp'),
    alt: 'Our official couple illustration',
  },
  cursor: {
    filename: 'us-cursor.webp',
    src: '/images/us-cursor.webp',
    exists: availableImages.has('us-cursor.webp'),
    alt: 'Our mini Roblox couple cursor',
  },
}

/**
 * Central personal media configuration containing real, verified photographs.
 */
export const MEDIA_ITEMS = [
  {
    id: 'media-01',
    displayOrder: 1,
    filename: 'couple-cover.jpg',
    originalFilename: 'IMG_6554.HEIC (JPEG-encoded)',
    mediaType: 'image',
    orientation: 'portrait',
    src: '/images/couple-cover.jpg',
    sectionAssignment: ['hero', 'final-surprise'],
    categories: ['My favourite pictures of us', 'Our dates'],
    caption: 'you pulling me close while the whole city lights up behind us. i wish i could keep this moment forever.',
    dateLabel: 'date to be added',
    rotation: -4,
  },
  {
    id: 'media-02',
    displayOrder: 2,
    filename: 'memory-01.jpg',
    originalFilename: 'IMG_6572.HEIC (JPEG-encoded)',
    mediaType: 'image',
    orientation: 'portrait',
    src: '/images/memory-01.jpg',
    sectionAssignment: ['hero', 'our-story'],
    categories: ['My favourite pictures of us', 'Moments I wish I could relive'],
    caption: 'surrounded by so many people, but all i wanted to do was look at you.',
    dateLabel: 'date to be added',
    rotation: 5,
  },
  {
    id: 'media-03',
    displayOrder: 3,
    filename: 'memory-02.jpg',
    originalFilename: 'photobooth-strip.jpg',
    mediaType: 'image',
    orientation: 'portrait',
    src: '/images/memory-02.jpg',
    sectionAssignment: ['scrapbook', 'ten-reasons'],
    categories: ['My favourite pictures of us', 'Our dates', 'Moments I wish I could relive'],
    caption: 'four little frames, countless feelings, and my favourite person making every frame special.',
    dateLabel: 'date to be added',
    rotation: -2,
    isPhotoboothStrip: true,
  },
  {
    id: 'media-04',
    displayOrder: 4,
    filename: 'memory-03.jpg',
    originalFilename: 'train-nap.jpg',
    mediaType: 'image',
    orientation: 'portrait',
    src: '/images/memory-03.jpg',
    sectionAssignment: ['scrapbook', 'timeline'],
    categories: ['Our candid pictures', 'Moments I wish I could relive'],
    caption: "your shoulder to rest on, your hand holding mine, and nowhere else i'd rather be.",
    dateLabel: 'date to be added',
    rotation: 3,
  },
  {
    id: 'media-05',
    displayOrder: 5,
    filename: 'memory-04.jpg',
    originalFilename: 'evening-laughter.jpg',
    mediaType: 'image',
    orientation: 'portrait',
    src: '/images/memory-04.jpg',
    sectionAssignment: ['our-story', 'scrapbook'],
    categories: ['Our silly moments', 'Our candid pictures'],
    caption: 'Caught mid-laugh when I tried hiding my face and failed.',
    dateLabel: 'date to be added',
    rotation: -5,
  },
  {
    id: 'media-06',
    displayOrder: 6,
    filename: 'memory-05.jpg',
    originalFilename: 'cafe-nap.jpg',
    mediaType: 'image',
    orientation: 'landscape',
    src: '/images/memory-05.jpg',
    sectionAssignment: ['scrapbook', 'board-game'],
    categories: ['Our silly moments', 'Our dates'],
    caption: 'Two exhausted idiots napping across a wooden counter between backpacks.',
    dateLabel: 'date to be added',
    rotation: 2,
  },
  {
    id: 'media-07',
    displayOrder: 7,
    filename: 'memory-06.jpg',
    originalFilename: 'street-walk.jpg',
    mediaType: 'image',
    orientation: 'portrait',
    src: '/images/memory-06.jpg',
    sectionAssignment: ['scrapbook', 'timeline'],
    categories: ['Our candid pictures', 'Moments I wish I could relive'],
    caption: 'Every ordinary walk feels lighter with your arm around me.',
    dateLabel: 'date to be added',
    rotation: -3,
  },
  {
    id: 'media-08',
    displayOrder: 8,
    filename: 'memory-07.jpg',
    originalFilename: 'train-smile.jpg',
    mediaType: 'image',
    orientation: 'portrait',
    src: '/images/memory-07.jpg',
    sectionAssignment: ['soundtrack', 'board-game', 'final-surprise'],
    categories: ['My favourite pictures of us', 'Moments I wish I could relive'],
    caption: 'our little train moment — you making that tiny finger heart and somehow giving me the biggest smile.',
    dateLabel: 'date to be added',
    rotation: 4,
  },
  {
    id: 'media-09',
    displayOrder: 9,
    filename: 'memory-08.jpg',
    originalFilename: 'glass-reflection.jpg',
    mediaType: 'image',
    orientation: 'portrait',
    src: '/images/memory-08.jpg',
    sectionAssignment: ['hero', 'scrapbook', 'board-game'],
    categories: ['Our candid pictures', 'Our silly moments'],
    caption: 'Standing right beside you, caught softly in the window glass.',
    dateLabel: 'date to be added',
    rotation: -4,
  },
]

export const SCRAPBOOK_CATEGORIES = [
  'All Memories',
  'My favourite pictures of us',
  'Our silly moments',
  'Our dates',
  'Our candid pictures',
  'Moments I wish I could relive',
]

export function getMediaById(id) {
  return MEDIA_ITEMS.find((item) => item.id === id) || null
}

export function getMediaForSection(sectionName) {
  return MEDIA_ITEMS.filter((item) => item.sectionAssignment.includes(sectionName))
}
