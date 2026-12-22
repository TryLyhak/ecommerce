import { isAdminUrl, markAdminArea } from './admin-area';

describe('admin area class', () => {
  it('knows the admin addresses', () => {
    expect(isAdminUrl('/admin')).toBeTrue();
    expect(isAdminUrl('/admin/orders/12')).toBeTrue();
    expect(isAdminUrl('/')).toBeFalse();
    expect(isAdminUrl('/product/oxford-shirt')).toBeFalse();
    expect(isAdminUrl('/login?returnUrl=%2Fadmin')).toBeFalse();
  });

  it('adds the class in the admin and removes it in the shop', () => {
    const root = document.createElement('html');

    markAdminArea(root, '/admin/products');
    expect(root.classList.contains('admin-area')).toBeTrue();

    markAdminArea(root, '/cart');
    expect(root.classList.contains('admin-area')).toBeFalse();
  });
});
