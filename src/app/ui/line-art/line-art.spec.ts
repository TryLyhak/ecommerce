import { lineArtKind } from './line-art';

describe('lineArtKind', () => {
  it('picks a drawing from the category words, and the bag when nothing fits', () => {
    expect(lineArtKind('electronics', 'Electronics')).toBe('phone');
    expect(lineArtKind('laptops')).toBe('laptop');
    expect(lineArtKind('mens-clothing', "Men's Clothing")).toBe('shirt');
    expect(lineArtKind('jewelry')).toBe('ring');
    expect(lineArtKind('home-living')).toBe('lamp');
    expect(lineArtKind('toys-games')).toBe('toy');
    expect(lineArtKind('something-else', null)).toBe('bag');
  });
});
