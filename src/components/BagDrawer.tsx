"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import {
  calculateShippingFee,
  FLAT_DELIVERY_FEE_PKR,
  formatPkr,
  FREE_SHIPPING_THRESHOLD_PKR,
  generateOrderReference,
  getFreeShippingProgress,
  getFreeShippingRemaining,
} from "@/lib/format";
import { buildBagCheckoutUrl } from "@/lib/whatsapp";
import { useCartStore, useHydrated } from "@/store/useCartStore";
import { DeliveryDetails } from "@/types/product";

const PAKISTAN_CITIES = [
  "Islamabad",
  "Rawalpindi",
  "Peshawar",
  "Lahore",
  "Karachi",
  "Multan",
  "Faisalabad",
  "Quetta",
  "Sialkot",
  "Gujranwala",
  "Abbottabad",
  "Mardan",
  "Swat (Mingora)",
  "Hyderabad",
  "Bahawalpur",
  "Other City (Pakistan)",
];

interface OrderReceipt {
  referenceId: string;
  whatsappUrl: string;
  total: number;
}

export function BagDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOutsideRef = useRef(false);
  const hydrated = useHydrated();

  const isBagOpen = useCartStore((s) => s.isBagOpen);
  const closeBag = useCartStore((s) => s.closeBag);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const [delivery, setDelivery] = useState<DeliveryDetails>({
    customerName: "",
    mobile: "",
    city: "Islamabad",
    streetAddress: "",
  });
  const [formError, setFormError] = useState<string>("");
  const [lastReceipt, setLastReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isBagOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isBagOpen]);

  const bagItems = useMemo(() => (hydrated ? items : []), [hydrated, items]);

  const subtotal = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.pricePkr * item.quantity, 0),
    [bagItems]
  );

  const shippingFee = calculateShippingFee(subtotal);
  const totalPayable = subtotal + shippingFee;
  const remainingForFree = getFreeShippingRemaining(subtotal);
  const progressPct = getFreeShippingProgress(subtotal);
  const totalCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  const handleCheckoutSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    if (bagItems.length === 0) return;

    const cleanName = delivery.customerName.trim();
    const cleanMobile = delivery.mobile.trim();
    const cleanAddress = delivery.streetAddress.trim();

    if (cleanName.length < 2) {
      setFormError("Please enter your full name for delivery.");
      return;
    }

    const pkMobileRegex = /^03\d{2}-?\d{7}$/;
    if (!pkMobileRegex.test(cleanMobile)) {
      setFormError("Please enter a valid Pakistani mobile number (03XX-XXXXXXX).");
      return;
    }

    if (!delivery.city) {
      setFormError("Please select your delivery city.");
      return;
    }

    if (cleanAddress.length < 8) {
      setFormError("Please enter your complete street address & house/sector number.");
      return;
    }

    const referenceId = generateOrderReference();
    const whatsappUrl = buildBagCheckoutUrl({
      referenceId,
      items: bagItems,
      delivery,
      subtotal,
      shippingFee,
      total: totalPayable,
    });

    setLastReceipt({
      referenceId,
      whatsappUrl,
      total: totalPayable,
    });

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="bag-drawer-title"
      closedby="any"
      onCancel={(e) => {
        e.preventDefault();
        closeBag();
      }}
      onClose={() => closeBag()}
      onPointerDown={(e) => {
        pointerDownOutsideRef.current = isOutside(e);
      }}
      onPointerUp={(e) => {
        if (pointerDownOutsideRef.current && isOutside(e)) closeBag();
        pointerDownOutsideRef.current = false;
      }}
      className="fixed inset-y-0 right-0 ml-auto mr-0 my-0 h-full max-h-none w-[min(480px,95vw)] max-w-none rounded-none border-l border-ink bg-canvas p-0 text-ink shadow-none"
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
          <div>
            <h1
              id="bag-drawer-title"
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink"
            >
              Shopping Bag ({totalCount})
            </h1>
            <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-muted">
              Cash on Delivery · WhatsApp Invoice
            </p>
          </div>
          <button
            type="button"
            onClick={closeBag}
            aria-label="Close shopping bag"
            autoFocus
            className="inline-flex h-9 w-9 items-center justify-center rounded-none border border-hairline text-ink hover:border-ink"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Live Free Nationwide Shipping Progress Bar */}
        <div className="border-b border-hairline bg-stone px-5 py-3.5">
          <div className="flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
              {subtotal === 0
                ? `Free Nationwide Shipping at ${formatPkr(FREE_SHIPPING_THRESHOLD_PKR)}`
                : remainingForFree === 0
                  ? "Unlocked: Free Nationwide Shipping"
                  : `Add ${formatPkr(remainingForFree)} for Free Shipping`}
            </span>
            <span className="tabular-nums text-muted">{progressPct}%</span>
          </div>
          <div
            role="progressbar"
            aria-label="Free nationwide shipping threshold progress"
            aria-valuemin={0}
            aria-valuemax={FREE_SHIPPING_THRESHOLD_PKR}
            aria-valuenow={Math.min(subtotal, FREE_SHIPPING_THRESHOLD_PKR)}
            className="mt-2 h-1.5 w-full rounded-none bg-hairline"
          >
            <div
              className="h-full rounded-none bg-ink transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {bagItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center border border-hairline bg-stone px-6 py-12 text-center">
              <ShoppingBag className="h-6 w-6 text-muted" strokeWidth={1.25} />
              <p className="mt-4 font-serif text-xl text-ink">
                Your Shopping Bag is Empty
              </p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
                Select wool shawls, handcrafted Peshawari chappals, or tailored
                outerwear to begin your WhatsApp COD order.
              </p>
              <button
                type="button"
                onClick={closeBag}
                className="mt-6 inline-flex h-11 items-center rounded-none border border-ink bg-ink px-6 text-[10px] font-medium uppercase tracking-[0.2em] text-canvas hover:bg-canvas hover:text-ink"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Line Items */}
              <ul className="divide-y divide-hairline">
                {bagItems.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeBag}
                      className="relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-none border border-hairline bg-stone"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover object-center"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${item.slug}`}
                            onClick={closeBag}
                            className="text-xs font-medium leading-snug text-ink hover:underline hover:underline-offset-4"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-muted hover:text-ink"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-muted">
                          Size: {item.selectedSize} · {item.color}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-hairline">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity for ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-none text-ink hover:bg-stone"
                          >
                            <Minus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                          <span className="tabular-nums inline-flex h-7 min-w-[2rem] items-center justify-center border-x border-hairline px-1.5 text-[11px] font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label={`Increase quantity for ${item.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-none text-ink hover:bg-stone"
                          >
                            <Plus className="h-3 w-3" strokeWidth={1.5} />
                          </button>
                        </div>

                        <span className="tabular-nums text-xs font-medium text-ink">
                          {formatPkr(item.pricePkr * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Order Reference Receipt Banner */}
              {lastReceipt && (
                <div
                  role="status"
                  className="border border-ink bg-stone p-4 text-xs"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                      strokeWidth={1.5}
                    />
                    <div className="space-y-1">
                      <p className="font-semibold uppercase tracking-[0.16em] text-ink">
                        Invoice Prepared · {lastReceipt.referenceId}
                      </p>
                      <p className="text-muted">
                        Total COD Payable:{" "}
                        <span className="tabular-nums font-medium text-ink">
                          {formatPkr(lastReceipt.total)}
                        </span>
                      </p>
                      <a
                        href={lastReceipt.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block pt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ink underline underline-offset-4"
                      >
                        Open WhatsApp Invoice Again →
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Inline COD Delivery Form */}
              <form
                id="cod-checkout-form"
                onSubmit={handleCheckoutSubmit}
                className="space-y-4 border-t border-hairline pt-5"
              >
                <div>
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink">
                    Delivery Details (Cash on Delivery)
                  </h2>
                  <p className="mt-1 text-[11px] text-muted">
                    Enter your address to generate a structured WhatsApp order
                    invoice to 0343-5232322.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="cod-customer-name"
                    className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink"
                  >
                    Customer Name
                  </label>
                  <input
                    id="cod-customer-name"
                    name="customerName"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="e.g. Hamza Afridi"
                    value={delivery.customerName}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, customerName: e.target.value }))
                    }
                    className="field-input mt-1.5 h-10 w-full rounded-none border border-hairline bg-canvas px-3 text-xs text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
                  />
                  <span className="field-error">
                    Please enter your full name.
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="cod-mobile"
                    className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink"
                  >
                    Mobile Number
                  </label>
                  <span className="mt-0.5 block text-[10px] tracking-[0.06em] text-muted">
                    Format: 03XX-XXXXXXX
                  </span>
                  <input
                    id="cod-mobile"
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    pattern="^03[0-9]{2}-?[0-9]{7}$"
                    placeholder="0343-5232322"
                    value={delivery.mobile}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, mobile: e.target.value }))
                    }
                    className="field-input mt-1 h-10 w-full rounded-none border border-hairline bg-canvas px-3 text-xs text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
                  />
                  <span className="field-error">
                    Enter a valid Pakistan mobile in 03XX-XXXXXXX format.
                  </span>
                </div>

                <div>
                  <label
                    htmlFor="cod-city"
                    className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink"
                  >
                    City
                  </label>
                  <select
                    id="cod-city"
                    name="city"
                    required
                    autoComplete="address-level2"
                    value={delivery.city}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, city: e.target.value }))
                    }
                    className="field-input mt-1.5 h-10 w-full rounded-none border border-hairline bg-canvas px-3 text-xs text-ink focus:border-ink focus:outline-none"
                  >
                    {PAKISTAN_CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cod-address"
                    className="block text-[10px] font-medium uppercase tracking-[0.18em] text-ink"
                  >
                    Street Address
                  </label>
                  <textarea
                    id="cod-address"
                    name="streetAddress"
                    required
                    minLength={8}
                    rows={2}
                    autoComplete="street-address"
                    placeholder="House / Street / Sector / Landmark"
                    value={delivery.streetAddress}
                    onChange={(e) =>
                      setDelivery((d) => ({ ...d, streetAddress: e.target.value }))
                    }
                    className="field-input mt-1.5 w-full rounded-none border border-hairline bg-canvas px-3 py-2 text-xs text-ink placeholder:text-muted/70 focus:border-ink focus:outline-none"
                  />
                  <span className="field-error">
                    Please provide your full street address.
                  </span>
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#9b1c1c]">
                    {formError}
                  </p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer Totals & WhatsApp Submit */}
        {bagItems.length > 0 && (
          <div className="border-t border-hairline bg-canvas px-5 py-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-muted">
                <span>Subtotal</span>
                <span className="tabular-nums text-ink">
                  {formatPkr(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Nationwide Delivery</span>
                <span className="tabular-nums text-ink">
                  {shippingFee === 0
                    ? "FREE"
                    : `${formatPkr(FLAT_DELIVERY_FEE_PKR)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-hairline pt-2 text-sm font-medium text-ink">
                <span className="uppercase tracking-[0.12em]">
                  Total COD Payable
                </span>
                <span className="tabular-nums">{formatPkr(totalPayable)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="cod-checkout-form"
              className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-none border border-ink bg-ink px-5 text-[11px] font-medium uppercase tracking-[0.2em] text-canvas transition-colors hover:bg-canvas hover:text-ink"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              <span>Send Order on WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
