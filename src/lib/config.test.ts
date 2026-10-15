import { readPositiveNumber } from './config';

describe('readPositiveNumber', () => {
  it('parses valid values', () => {
    expect(readPositiveNumber('10', 5)).toBe(10);
    expect(readPositiveNumber('2.5', 5)).toBe(2.5);
  });

  it('falls back on missing or invalid values', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(readPositiveNumber(undefined, 5)).toBe(5);
    expect(readPositiveNumber('', 5)).toBe(5);
    expect(readPositiveNumber('abc', 5)).toBe(5);
    expect(readPositiveNumber('-1', 5)).toBe(5);
    expect(warn).toHaveBeenCalledTimes(2);
    warn.mockRestore();
  });
});
