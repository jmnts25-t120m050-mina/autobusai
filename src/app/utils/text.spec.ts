import { toKey, toSearchable } from './text';

describe('text utils', () => {
  it('should escape characters forbidden in Firebase keys', () => {
    expect(toKey('UAB Ž.#$[]/~')).toBe('uab ž~1~2~3~4~5~6~0');
  });

  it('should give different names different keys', () => {
    expect(toKey('a.b')).not.toBe(toKey('a~1b'));
  });

  it('should ignore case, diacritics and outer spaces when searching', () => {
    expect(toSearchable('  Žirmūnų Šilelis ')).toBe('zirmunu silelis');
  });
});
