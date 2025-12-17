import { formatCurrency, formatDate, generateOrderNumber, generateTrackingNumber } from '@/lib/utils';

describe('Utils', () => {
  describe('formatCurrency', () => {
    it('formats number as USD currency', () => {
      expect(formatCurrency(100)).toBe('$100.00');
      expect(formatCurrency(1234.56)).toBe('$1,234.56');
      expect(formatCurrency(0)).toBe('$0.00');
    });
  });

  describe('formatDate', () => {
    it('formats ISO date string to readable format', () => {
      const result = formatDate('2024-12-15T10:30:00Z');
      expect(result).toMatch(/Dec 15, 2024/);
    });
  });

  describe('generateOrderNumber', () => {
    it('generates order number with ORD prefix', () => {
      const orderNumber = generateOrderNumber();
      expect(orderNumber).toMatch(/^ORD-/);
    });

    it('generates unique order numbers', () => {
      const order1 = generateOrderNumber();
      const order2 = generateOrderNumber();
      expect(order1).not.toBe(order2);
    });
  });

  describe('generateTrackingNumber', () => {
    it('generates tracking number with TRK prefix', () => {
      const trackingNumber = generateTrackingNumber();
      expect(trackingNumber).toMatch(/^TRK/);
    });
  });
});
