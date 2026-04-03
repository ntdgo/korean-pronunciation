import { G2p } from '../src';

describe('G2p', () => {
  let g2p: G2p;

  beforeAll(() => {
    g2p = new G2p();
  });

  describe('basic pronunciation rules', () => {
    test('final consonant neutralization (Rule 9)', () => {
      expect(g2p.convert('닦다')).toBe('닥따');
      expect(g2p.convert('있다')).toBe('읻따');
      expect(g2p.convert('넋')).toBe('넉');
    });

    test('compound coda simplification (Rule 10/11)', () => {
      expect(g2p.convert('읽다')).toBe('익따');
      expect(g2p.convert('닭')).toBe('닥');
    });

    test('ㅎ aspiration (Rule 12)', () => {
      expect(g2p.convert('놓고')).toBe('노코');
      expect(g2p.convert('좋다')).toBe('조타');
    });

    test('linking (Rule 13)', () => {
      expect(g2p.convert('옷이')).toBe('오시');
    });

    test('palatalization (Rule 17)', () => {
      expect(g2p.convert('같이')).toBe('가치');
    });

    test('nasal assimilation (Rule 18)', () => {
      expect(g2p.convert('먹는')).toBe('멍는');
      expect(g2p.convert('합니다')).toBe('함니다');
    });

    test('hardening (Rule 23)', () => {
      expect(g2p.convert('학교')).toBe('학꾜');
      expect(g2p.convert('깎다')).toBe('깍따');
    });
  });

  describe('English conversion', () => {
    test('English words to Hangul', () => {
      expect(g2p.convert('mp3')).toBe('엠피쓰리');
      expect(g2p.convert('file')).toBe('파일');
      expect(g2p.convert('game')).toBe('게임');
      expect(g2p.convert('bus')).toBe('버스');
    });
  });

  describe('number conversion', () => {
    test('bound nouns with pure Korean numerals', () => {
      expect(g2p.convert('3개를')).toContain('세');
    });
  });

  describe('descriptive mode', () => {
    test('colloquial pronunciation', () => {
      const result = g2p.convert('나의', { descriptive: true });
      expect(result).toBe('나이');
    });
  });

  describe('full pipeline', () => {
    test('mixed Korean/English/numbers', () => {
      const result = g2p.convert('나의 친구가 mp3 file 3개를 다운받고 있다');
      expect(result).toContain('엠피쓰리');
      expect(result).toContain('파일');
      expect(result).toContain('세개');
    });
  });

  describe('idioms', () => {
    test('idiom replacements', () => {
      expect(g2p.convert('의견란')).toBe('의견난');
      expect(g2p.convert('갈등')).toBe('갈뜽');
    });
  });

  describe('options', () => {
    test('toSyl=false returns decomposed jamo', () => {
      const result = g2p.convert('가', { toSyl: false });
      expect(result).not.toBe('가');
      expect(result).toContain('\u1100'); // ᄀ
      expect(result).toContain('\u1161'); // ᅡ
    });
  });
});
