import { CartItem, DeliveryDetails, Product } from "@/types/product";
import { formatPkr } from "@/lib/format";

export const KHANANA_WHATSAPP_NUMBER = "923435232322";
export const KHANANA_WHATSAPP_DISPLAY = "0343-5232322";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${KHANANA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface ExpressWhatsAppOrderInput {
  product: Product;
  selectedSize: string;
  quantity: number;
}

export function buildExpressOrderUrl({
  product,
  selectedSize,
  quantity,
}: ExpressWhatsAppOrderInput): string {
  const safeQty = Math.max(1, quantity);
  const lineTotal = product.pricePkr * safeQty;

  const lines = [
    "Assalam-o-Alaikum Khanana | خانانہ,",
    "I would like to place an Express Order:",
    "",
    `• Product: ${product.name} (${product.urduTitle})`,
    `• SKU: ${product.sku}`,
    `• Color: ${product.color}`,
    `• Size: ${selectedSize}`,
    `• Quantity: ${safeQty}`,
    `• Unit Price: ${formatPkr(product.pricePkr)}`,
    `• Total: ${formatPkr(lineTotal)}`,
    "",
    "Please confirm availability and Cash on Delivery dispatch details.",
  ];

  return buildWhatsAppUrl(lines.join("\n"));
}

export interface BagCheckoutWhatsAppInput {
  referenceId: string;
  items: CartItem[];
  delivery: DeliveryDetails;
  subtotal: number;
  shippingFee: number;
  total: number;
}

export function buildBagCheckoutUrl({
  referenceId,
  items,
  delivery,
  subtotal,
  shippingFee,
  total,
}: BagCheckoutWhatsAppInput): string {
  const itemLines = items.map((item, index) => {
    const lineTotal = formatPkr(item.pricePkr * item.quantity);
    return `${index + 1}. ${item.name} — Size: ${item.selectedSize} × ${item.quantity} = ${lineTotal}`;
  });

  const shippingLabel =
    shippingFee === 0 ? "FREE (Nationwide Order Rs. 5,000+)" : formatPkr(shippingFee);

  const lines = [
    "==================================",
    "KHANANA | خانانہ — COD ORDER INVOICE",
    `Order Reference: ${referenceId}`,
    "==================================",
    "",
    "ITEMS ORDERED:",
    ...itemLines,
    "",
    `Subtotal: ${formatPkr(subtotal)}`,
    `Delivery Fee: ${shippingLabel}`,
    `TOTAL COD PAYABLE: ${formatPkr(total)}`,
    "",
    "DELIVERY DETAILS:",
    `• Customer: ${delivery.customerName.trim()}`,
    `• Mobile: ${delivery.mobile.trim()}`,
    `• City: ${delivery.city.trim()}`,
    `• Address: ${delivery.streetAddress.trim()}`,
    "",
    "Thank you — @khananaofficial2.0",
  ];

  return buildWhatsAppUrl(lines.join("\n"));
}
