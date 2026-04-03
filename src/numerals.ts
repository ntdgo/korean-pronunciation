/**
 * Number to Korean conversion.
 * Ported from g2pk/numerals.py
 */

const BOUND_NOUNS = '군데 권 개 그루 닢 대 두 마리 모 모금 뭇 발 발짝 방 번 벌 보루 살 수 술 시 쌈 움큼 정 짝 채 척 첩 축 켤레 톨 통';

const digits = '123456789';
const names = '일이삼사오육칠팔구';
const digit2name: Record<string, string> = {};
for (let k = 0; k < digits.length; k++) {
  digit2name[digits[k]] = names[k];
}

const modifiers = '한 두 세 네 다섯 여섯 일곱 여덟 아홉'.split(' ');
const decimals = '열 스물 서른 마흔 쉰 예순 일흔 여든 아흔'.split(' ');
const digit2mod: Record<string, string> = {};
const digit2dec: Record<string, string> = {};
for (let k = 0; k < digits.length; k++) {
  digit2mod[digits[k]] = modifiers[k];
  digit2dec[digits[k]] = decimals[k];
}

/**
 * Convert a number string to Korean.
 * @param num - number string (digits and commas)
 * @param sino - if true, use Sino-Korean numerals; otherwise pure Korean
 */
export function processNum(num: string, sino = true): string {
  num = num.replace(/,/g, '');

  if (num === '0') return '영';
  if (!sino && num === '20') return '스무';

  const spelledout: string[] = [];
  for (let idx = 0; idx < num.length; idx++) {
    const digit = num[idx];
    let i = num.length - idx - 1;
    let name = '';

    if (sino) {
      if (i === 0) {
        name = digit2name[digit] || '';
      } else if (i === 1) {
        name = (digit2name[digit] || '') + '십';
        name = name.replace('일십', '십');
      }
    } else {
      if (i === 0) {
        name = digit2mod[digit] || '';
      } else if (i === 1) {
        name = digit2dec[digit] || '';
      }
    }

    if (digit === '0') {
      if (i % 4 === 0) {
        const lastThree = spelledout.slice(-Math.min(3, spelledout.length));
        if (lastThree.join('') === '') {
          spelledout.push('');
          continue;
        }
      } else {
        spelledout.push('');
        continue;
      }
    }

    if (i === 2) {
      name = (digit2name[digit] || '') + '백';
      name = name.replace('일백', '백');
    } else if (i === 3) {
      name = (digit2name[digit] || '') + '천';
      name = name.replace('일천', '천');
    } else if (i === 4) {
      name = (digit2name[digit] || '') + '만';
      name = name.replace('일만', '만');
    } else if (i === 5) {
      name = (digit2name[digit] || '') + '십';
      name = name.replace('일십', '십');
    } else if (i === 6) {
      name = (digit2name[digit] || '') + '백';
      name = name.replace('일백', '백');
    } else if (i === 7) {
      name = (digit2name[digit] || '') + '천';
      name = name.replace('일천', '천');
    } else if (i === 8) {
      name = (digit2name[digit] || '') + '억';
    } else if (i === 9) {
      name = (digit2name[digit] || '') + '십';
    } else if (i === 10) {
      name = (digit2name[digit] || '') + '백';
    } else if (i === 11) {
      name = (digit2name[digit] || '') + '천';
    } else if (i === 12) {
      name = (digit2name[digit] || '') + '조';
    } else if (i === 13) {
      name = (digit2name[digit] || '') + '십';
    } else if (i === 14) {
      name = (digit2name[digit] || '') + '백';
    } else if (i === 15) {
      name = (digit2name[digit] || '') + '천';
    }
    spelledout.push(name);
  }

  return spelledout.join('');
}

/**
 * Convert annotated string so that arabic numerals are spelled out.
 */
export function convertNum(str: string): string {
  const boundNounSet = BOUND_NOUNS.split(' ');

  // Bound Nouns
  const bnRegex = /([\d][\d,]*)([\uAC00-\uD7A3]+)\/B/g;
  const tokens = new Set<string>();
  let match;
  while ((match = bnRegex.exec(str)) !== null) {
    tokens.add(match[0]);
  }

  for (const token of tokens) {
    const m = token.match(/([\d][\d,]*)([\uAC00-\uD7A3]+)\/B/);
    if (!m) continue;
    const [, num, bn] = m;
    const sino = !boundNounSet.includes(bn);
    const spelledout = processNum(num, sino);
    str = str.replaceAll(`${num}${bn}/B`, `${spelledout}${bn}/B`);
  }

  // digit by digit for remaining digits
  const allDigits = '0123456789';
  const allNames = '영일이삼사오육칠팔구';
  for (let k = 0; k < allDigits.length; k++) {
    str = str.replaceAll(allDigits[k], allNames[k]);
  }

  return str;
}
