import { lineArtKind } from './line-art';

describe('lineArtKind', () => {
  it('picks a drawing from the category words, and the bag when nothing fits', () => {
    expect(lineArtKind('electronics', 'Electronics')).toBe('phone');
    expect(lineArtKind('laptops')).toBe('laptop');
    expect(lineArtKind('mens-clothing', "Men's Clothing")).toBe('shirt');
    expect(lineArtKind('jewelry')).toBe('ring');
    expect(lineArtKind('home-living')).toBe('lamp');
    expect(lineArtKind('toys-games')).toBe('toy');
    expect(lineArtKind('car', 'Car')).toBe('toy');
    expect(lineArtKind('airplane', 'Airplane')).toBe('plane');
    expect(lineArtKind('anime', 'Anime')).toBe('bear');
    expect(lineArtKind('model-cars', 'Model cars')).toBe('toy');
    expect(lineArtKind('skincare', 'Skincare')).toBe('bottle'); // "car" inside another word is not a car
    expect(lineArtKind('something-else', null)).toBe('bag');
  });
});
