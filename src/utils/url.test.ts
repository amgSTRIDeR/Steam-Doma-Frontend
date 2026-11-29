import { describe, expect, it } from 'vitest';
import { toHttps } from './url';

describe('toHttps', () => {
  it('upgrades http URLs and keeps others intact', () => {
    expect(toHttps('http://video.example.com/a.mp4')).toBe('https://video.example.com/a.mp4');
    expect(toHttps('https://example.com/a.jpg')).toBe('https://example.com/a.jpg');
    expect(toHttps(null)).toBeNull();
    expect(toHttps('')).toBeNull();
  });
});
