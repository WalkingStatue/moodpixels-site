import type { FaceStyle } from '../moodface/faceStyles';

/**
 * Worlds: complete looks for the app, sold with Plus.
 *
 * A world changes the neutral colours, the corners, the shape of a day, the
 * faces and the scenery behind a mood. It never changes a mood's own colour,
 * which is the user's data, and the accent still comes from the day.
 */
export const WORLD_IDS = ['classic', 'arcade', 'paper', 'garden', 'sketchbook', 'robot'] as const;
export type WorldId = (typeof WORLD_IDS)[number];

/** How one day is drawn in a grid. */
export type DayShape = 'soft' | 'square' | 'folded' | 'flower' | 'blob' | 'round';
export type Scenery = 'scanlines' | 'facets' | 'hills' | 'dots' | 'panel';

export type World = {
  label: string;
  blurb: string;
  faceStyle: FaceStyle;
  /**
   * Hue for backgrounds and text, with a multiplier on the usual saturation.
   * `null` takes both from the mood, which is what the classic look does.
   */
  neutral: { hue: number; saturation: number } | null;
  /** Corner radii in dp. `control` is for buttons, tabs and the dock. */
  radius: { card: number; tile: number; control: number };
  day: DayShape;
  scenery: Scenery | null;
  /** Ink outlines around cards and the dock. */
  outlined: boolean;
};

const ROUND = 9999;

export const worlds: Record<WorldId, World> = {
  classic: {
    label: 'Classic', blurb: 'Soft light and round corners',
    faceStyle: 'classic', neutral: null,
    radius: { card: 22, tile: 18, control: ROUND }, day: 'soft', scenery: null, outlined: false,
  },
  arcade: {
    label: 'Arcade', blurb: 'Square corners and big pixels',
    faceStyle: 'pixel', neutral: { hue: 236, saturation: 2.4 },
    radius: { card: 4, tile: 4, control: 4 }, day: 'square', scenery: 'scanlines', outlined: false,
  },
  paper: {
    label: 'Paper', blurb: 'Folded corners on warm card',
    faceStyle: 'origami', neutral: { hue: 34, saturation: 2 },
    radius: { card: 14, tile: 12, control: ROUND }, day: 'folded', scenery: 'facets', outlined: false,
  },
  garden: {
    label: 'Garden', blurb: 'Every logged day grows a flower',
    faceStyle: 'bloom', neutral: { hue: 112, saturation: 1.7 },
    radius: { card: 28, tile: 22, control: ROUND }, day: 'flower', scenery: 'hills', outlined: false,
  },
  sketchbook: {
    label: 'Sketchbook', blurb: 'Ink outlines on dotted paper',
    faceStyle: 'doodle', neutral: { hue: 46, saturation: 0.7 },
    radius: { card: 20, tile: 16, control: ROUND }, day: 'blob', scenery: 'dots', outlined: true,
  },
  robot: {
    label: 'Robot', blurb: 'Round lights on a cool panel',
    faceStyle: 'bot', neutral: { hue: 200, saturation: 1.3 },
    radius: { card: 12, tile: 10, control: 14 }, day: 'round', scenery: 'panel', outlined: false,
  },
};

export function parseWorld(value: string | null | undefined): WorldId {
  return (WORLD_IDS as readonly string[]).includes(value ?? '') ? (value as WorldId) : 'classic';
}

export const WORLD_KEY = 'moodpixels_world';

/** Five petals as one outline, so it can be stroked: arcs that meet between petals. */
const flower = (() => {
  const meet = Array.from({ length: 5 }, (_, i) => {
    const angle = ((i * 72 - 126) * Math.PI) / 180;
    return `${(50 + 39.54 * Math.cos(angle)).toFixed(2)} ${(50 + 39.54 * Math.sin(angle)).toFixed(2)}`;
  });
  return `M${meet[0]}${[1, 2, 3, 4, 0].map((i) => `A24 24 0 0 1 ${meet[i]}`).join('')}Z`;
})();

/** Day shapes a plain view cannot draw, as one path in a 100 x 100 box. */
export const DAY_PATHS: Partial<Record<DayShape, string>> = {
  folded: 'M6 0H70L100 30V94Q100 100 94 100H6Q0 100 0 94V6Q0 0 6 0Z',
  flower,
};
