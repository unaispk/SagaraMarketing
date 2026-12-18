import { Link } from 'react-router-dom';
import { getUnitPrice, useCart } from '../context/CartContext';
import { CloseIcon, MinusIcon, PlusIcon, TrashIcon, WhatsAppIcon } from './Icons';

export default function EnquiryDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    setQuantity,
    clearCart,
    summary,
    whatsappCheckoutUrl,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Enquiry bag"
    >
      <button
        type="button"
        aria-label="Close enquiry bag"
        onClick={() => setIsDrawerOpen(false)}
        className="flex-1 cursor-default"
      />

      <aside className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Enquiry Bag</h2>
            <p className="text-xs text-slate-500">
              Wholesale pricing applies automatically at minimum bulk qty
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close"
            className="rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                <WhatsAppIcon className="h-6 w-6" />
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-900">
                Your enquiry bag is empty
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-500">
                Add cleaning essentials from the catalog to build a retail or wholesale WhatsApp order.
              </p>
              <Link
                to="/products"
                onClick={() => setIsDrawerOpen(false)}
                className="mt-5 rounded-full bg-teal-600 px-5 py-2.5 text-xs font-semibold text-white shadow-soft transition-colors hover:bg-teal-700"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map(({ product, quantity }) => {
                const { unitPrice, isWholesale } = getUnitPrice(product, quantity);
                const remainingForWholesale =
                  product.minWholesaleQty && !isWholesale
                    ? product.minWholesaleQty - quantity
                    : 0;

                return (
                  <li
                    key={product.id}
                    className="rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5"
                  >
                    <div className="flex gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-2 ring-1 ring-slate-200/70">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="truncate text-sm font-semibold text-slate-900">
                              {product.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {product.size} · ₹{unitPrice}/pc
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setQuantity(product.id, 0)}
                            aria-label={`Remove ${product.name}`}
                            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white p-0.5">
                            <button
                              type="button"
                              onClick={() => setQuantity(product.id, quantity - 1)}
                              aria-label="Decrease quantity"
                              className="rounded-full p-1 text-slate-600 hover:bg-slate-100"
                            >
                              <MinusIcon className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[2rem] text-center text-xs font-semibold tabular-nums text-slate-900">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQuantity(product.id, quantity + 1)}
                              aria-label="Increase quantity"
                              className="rounded-full p-1 text-slate-600 hover:bg-slate-100"
                            >
                              <PlusIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-sm font-bold tabular-nums text-slate-900">
                              ₹{unitPrice * quantity}
                            </span>
                            {isWholesale ? (
                              <span className="ml-1.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                                Wholesale
                              </span>
                            ) : (
                              remainingForWholesale > 0 && (
                                <button
                                  type="button"
                                  onClick={() => setQuantity(product.id, product.minWholesaleQty)}
                                  className="block text-[11px] font-medium text-teal-700 hover:underline"
                                >
                                  +{remainingForWholesale} for ₹{product.wholesalePrice}/pc
                                </button>
                              )
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-100 bg-slate-50/80 px-5 py-4">
            <div className="space-y-1.5 text-sm">
              {summary.totalSavings > 0 && (
                <div className="flex items-center justify-between text-xs font-medium text-emerald-700">
                  <span>Wholesale savings applied</span>
                  <span>-₹{summary.totalSavings}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-slate-600">
                  Estimated total ({summary.totalCount} items)
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-slate-900">
                  ₹{summary.totalAmount}
                </span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={clearCart}
                className="rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
              >
                Clear
              </button>
              <a
                href={whatsappCheckoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-600 to-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all hover:from-teal-700 hover:to-emerald-700"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Send Order on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
