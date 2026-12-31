/** Cartoon films, purely 2D: the host's AI is the artist; here the drawings are asked for, checked, scored, corrected and made to move. */
export { cartoonShot, type CartoonShotFrame, type CartoonShotScene } from './scene';
export { boxOf } from './box';
export { FOOT, STRIP } from './sheets';
export { reportOf as reportOnCartoon, workOnCartoon, type CartoonReport, type CartoonWork } from './work';
export { NoAnswer, type Cartoon, type CartoonQuestion, type CartoonSheet, type CartoonSprite, type CartoonStudio } from './types';
