import { formatKhqrAmount, parseKhqr } from './khqr';

// Builds one EMV field: tag + 2-digit length + value
const field = (tag: string, value: string) => tag + String(value.length).padStart(2, '0') + value;

describe('KHQR parser', () => {
  // The same layout PayWay returned in the sandbox probe (merchant account, currency, amount, name...)
  const usdQr =
    field('00', '01') +
    field('01', '12') +
    field('30', '0016abaakhppxxx@abaa') +
    field('52', '5999') +
    field('53', '840') +
    field('54', '11.50') +
    field('58', 'KH') +
    field('59', 'Scott Shop') +
    field('60', 'Phnom Penh') +
    field('63', 'ADC8');

  it('reads the merchant name, a USD amount with decimals and the currency', () => {
    expect(parseKhqr(usdQr)).toEqual({ merchantName: 'Scott Shop', amount: 11.5, currency: 'USD' });
  });

  it('reads a KHR amount without decimals', () => {
    const khrQr = field('53', '116') + field('54', '45000') + field('59', 'Scott Shop');

    expect(parseKhqr(khrQr)).toEqual({ merchantName: 'Scott Shop', amount: 45000, currency: 'KHR' });
  });

  it('gives null for missing tags', () => {
    expect(parseKhqr(field('00', '01') + field('58', 'KH'))).toEqual({
      merchantName: null,
      amount: null,
      currency: null,
    });
  });

  it('never crashes on empty, broken or strange text', () => {
    const empty = { merchantName: null, amount: null, currency: null };

    expect(parseKhqr('')).toEqual(empty);
    expect(parseKhqr(null)).toEqual(empty);
    expect(parseKhqr(undefined)).toEqual(empty);
    expect(parseKhqr('SANDBOX-PAYMENT|KHQR|PAY-1|11.50 USD')).toEqual(empty);
    // The length says 20 but only 4 characters follow: the field is ignored
    expect(parseKhqr(field('53', '840') + '5920Shop')).toEqual({ merchantName: null, amount: null, currency: 'USD' });
  });

  it('ignores an amount that is not a number and an unknown currency', () => {
    expect(parseKhqr(field('53', '978') + field('54', '1O.00'))).toEqual({
      merchantName: null,
      amount: null,
      currency: null,
    });
  });

  it('formats USD with two decimals and KHR without decimals', () => {
    expect(formatKhqrAmount(11.5, 'USD')).toBe('11.50');
    expect(formatKhqrAmount(1234, 'USD')).toBe('1,234.00');
    expect(formatKhqrAmount(45000, 'KHR')).toBe('45,000');
  });
});
