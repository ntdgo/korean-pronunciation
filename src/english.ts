/**
 * English to Hangul conversion using CMU Pronouncing Dictionary.
 * Ported from g2pk/english.py
 */

import { adjust, compose, toChoseong, toJungseong, toJongseong, reconstruct } from './utils';

/**
 * Convert English words in a string to Korean Hangul.
 */
export function convertEng(str: string, cmu: Record<string, string[]>): string {
  const engWords = new Set(str.match(/[A-Za-z']+/g) || []);

  for (const engWord of engWords) {
    const word = engWord.toLowerCase();
    if (!(word in cmu)) continue;

    const arpabets = cmu[word];
    const phonemes = adjust(arpabets);
    let ret = '';

    for (let i = 0; i < phonemes.length; i++) {
      const p = phonemes[i];
      const pPrev = i > 0 ? phonemes[i - 1] : '^';
      const pNext = i < phonemes.length - 1 ? phonemes[i + 1] : '$';
      const pNext2 = i < phonemes.length - 2 ? phonemes[i + 1] : '$';

      const shortVowels = ['AE', 'AH', 'AX', 'EH', 'IH', 'IX', 'UH'];
      const vowels = 'AEIOUY';
      const consonants = 'BCDFGHJKLMNPQRSTVWXZ';
      const syllableFinalOrConsonants = '$BCDFGHJKLMNPQRSTVWXZ';

      // 1항. 무성 파열음
      if ('PTK'.includes(p) && p.length === 1) {
        if (shortVowels.includes(pPrev.slice(0, 2)) && pNext === '$') {
          ret += toJongseong(p);
        } else if (shortVowels.includes(pPrev.slice(0, 2)) && !('AEIOULRMN'.includes(pNext[0]))) {
          ret += toJongseong(p);
        } else if ('$BCDFGHJKLMNPQRSTVWXYZ'.includes(pNext[0])) {
          ret += toChoseong(p);
          ret += '\u1173'; // ᅳ
        } else {
          ret += toChoseong(p);
        }
      }
      // 2항. 유성 파열음
      else if ('BDG'.includes(p) && p.length === 1) {
        ret += toChoseong(p);
        if (syllableFinalOrConsonants.includes(pNext[0])) {
          ret += '\u1173'; // ᅳ
        }
      }
      // 3항. 마찰음
      else if (['S', 'Z', 'F', 'V', 'TH', 'DH', 'SH', 'ZH'].includes(p)) {
        ret += toChoseong(p);

        if (['S', 'Z', 'F', 'V', 'TH', 'DH'].includes(p)) {
          if (syllableFinalOrConsonants.includes(pNext[0])) {
            ret += '\u1173'; // ᅳ
          }
        } else if (p === 'SH') {
          if (pNext[0] === '$') {
            ret += '\u1175'; // ᅵ
          } else if (consonants.includes(pNext[0])) {
            ret += '\u1172'; // ᅲ
          } else {
            ret += 'Y';
          }
        } else if (p === 'ZH') {
          if (syllableFinalOrConsonants.includes(pNext[0])) {
            ret += '\u1175'; // ᅵ
          }
        }
      }
      // 4항. 파찰음
      else if (['TS', 'DZ', 'CH', 'JH'].includes(p)) {
        ret += toChoseong(p);

        if (syllableFinalOrConsonants.includes(pNext[0])) {
          if (p === 'TS' || p === 'DZ') {
            ret += '\u1173'; // ᅳ
          } else {
            ret += '\u1175'; // ᅵ
          }
        }
      }
      // 5항. 비음
      else if (['M', 'N', 'NG'].includes(p)) {
        if ((p === 'M' || p === 'N') && vowels.includes(pNext[0])) {
          ret += toChoseong(p);
        } else {
          ret += toJongseong(p);
        }
      }
      // 6항. 유음
      else if (p === 'L') {
        if (pPrev === '^') {
          ret += toChoseong(p);
        } else if ('$BCDFGHJKLPQRSTVWXZ'.includes(pNext[0])) {
          ret += toJongseong(p);
        } else if (pPrev === 'M' || pPrev === 'N') {
          ret += toChoseong(p);
        } else if (vowels.includes(pNext[0])) {
          ret += '\u11AF\u1105'; // ᆯᄅ
        } else if ((pNext === 'M' || pNext === 'N') && !vowels.includes(pNext2[0])) {
          ret += '\u11AF\uB974'; // ᆯ르
        }
      }
      // custom: ER
      else if (p === 'ER') {
        if (vowels.includes(pPrev[0])) {
          ret += '\u110B'; // ᄋ
        }
        ret += toJungseong(p);
        if (vowels.includes(pNext[0])) {
          ret += '\u1105'; // ᄅ
        }
      }
      // custom: R
      else if (p === 'R') {
        if (vowels.includes(pNext[0])) {
          ret += toChoseong(p);
        }
      }
      // 8항. 중모음
      else if ('AEIOU'.includes(p[0])) {
        ret += toJungseong(p);
      }
      // default
      else {
        ret += toChoseong(p);
      }
    }

    ret = reconstruct(ret);
    ret = compose(ret);
    // remove remaining hangul jamo
    ret = ret.replace(/[\u1100-\u11FF]/g, '');
    str = str.replaceAll(engWord, ret);
  }
  return str;
}
