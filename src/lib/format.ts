export const FREE_SHIPPING_THRESHOLD_PKR = 5000;
export const FLAT_DELIVERY_FEE_PKR = 250;

export function formatPkr(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString("en-PK")}`;
}

export function calculateShippingFee(subtotalPkr: number): number {
  if (subtotalPkr <= 0 || subtotalPkr >= FREE_SHIPPING_THRESHOLD_PKR) {
    return 0;
  }
  return FLAT_DELIVERY_FEE_PKR;
}

export function getFreeShippingRemaining(subtotalPkr: number): number {
  return Math.max(0, FREE_SHIPPING_THRESHOLD_PKR - subtotalPkr);
}

export function getFreeShippingProgress(subtotalPkr: number): number {
  if (subtotalPkr <= 0) return 0;
  return Math.min(100, Math.round((subtotalPkr / FREE_SHIPPING_THRESHOLD_PKR) * 100));
}

export function generateOrderReference(): string {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  return `#KHN-${randomCode}`;
}
