import type { WorldId } from './worlds';

/** The site always shows the classic world; a face can still ask for another with `faceStyle`. */
export const useWorld = (): WorldId => 'classic';
