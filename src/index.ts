/**
 * korean-pronunciation - Korean grapheme-to-phoneme converter
 *
 * Converts written Korean (Hangul) to its pronunciation.
 * Node.js port of g2pK (https://github.com/Kyubyong/g2pK).
 *
 * @example
 * ```typescript
 * import { G2p } from 'korean-pronunciation';
 *
 * const g2p = new G2p();
 * console.log(g2p.convert('나의 친구가 3개를 다운받고 있다'));
 * // 나의 친구가 세개를 다운받꼬 읻따
 *
 * // Descriptive (colloquial) pronunciation
 * console.log(g2p.convert('나의 친구', { descriptive: true }));
 * // 나에 친구
 * ```
 */

export { G2p } from './g2p';
export type { G2pOptions } from './g2p';
export { h2j, j2h, isHangulSyllable } from './jamo';
export { compose } from './utils';
export { processNum, convertNum } from './numerals';
export { convertEng } from './english';
