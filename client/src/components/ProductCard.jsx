<<<<<<< HEAD
import { getWhatsAppUrl } from '../config/contact';
import { useCart } from '../context/CartContext';
import { MinusIcon, PlusIcon, WhatsAppIcon } from './Icons';

export default function ProductCard({ product, highlightWholesale = false }) {
  const { items, addItem, setQuantity, setIsDrawerOpen } = useCart();
  const entry = items.find((item) => item.product.id === product.id);
  const quantity = entry?.quantity ?? 0;

  const savingsPct = product.wholesalePrice
    ? Math.round(((product.retailPrice - product.wholesalePrice) / product.retailPrice) * 100)
    : 0;

  const singleProductWhatsApp = getWhatsAppUrl(
    `Hello Sagara Marketing, I would like to enquire about ${product.name} (${product.size}).`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-card-hover">
      <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-teal-50/90 via-white to-emerald-50/70 p-6">
        <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" />

        <span className="absolute left-3.5 top-3.5 rounded-full border border-teal-200/70 bg-white/90 px-3 py-1 text-[11px] font-semibold text-teal-800 backdrop-blur-sm">
          {product.category}
        </span>

        <span className="absolute right-3.5 top-3.5 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {product.size}
        </span>

        <img
          src={product.image}
          alt={product.name}
          className="relative z-10 h-40 w-40 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
=======
export default function ProductCard({ product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex aspect-square items-center justify-center bg-teal-50/50 p-6">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain"
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
          loading="lazy"
        />
      </div>

<<<<<<< HEAD
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-bold tracking-tight text-slate-900">
          {product.name}
        </h3>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {highlightWholesale && product.wholesalePrice ? 'Wholesale Rate' : 'Retail Price'}
            </p>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold tabular-nums text-slate-900">
                ₹{highlightWholesale && product.wholesalePrice ? product.wholesalePrice : product.retailPrice}
              </span>
              {highlightWholesale && product.wholesalePrice && (
                <span className="text-xs font-medium text-slate-400 line-through">
                  ₹{product.retailPrice}
                </span>
              )}
              <span className="text-xs font-medium text-slate-500">/ pack</span>
            </div>
          </div>

          {savingsPct > 0 && (
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200/70">
              Save {savingsPct}% bulk
            </span>
          )}
        </div>

        {product.wholesalePrice && (
          <div className="mt-3 flex items-center justify-between rounded-2xl border border-teal-100 bg-teal-50/50 px-3.5 py-2 text-xs text-slate-700">
            <span>
              Wholesale: <strong className="font-bold text-teal-800">₹{product.wholesalePrice}</strong>
            </span>
            {product.minWholesaleQty && (
              <span className="font-medium text-teal-700">Min {product.minWholesaleQty} pcs</span>
            )}
          </div>
        )}

        <div className="mt-4 flex items-center gap-2 pt-1">
          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => addItem(product, 1)}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-teal-700"
            >
              <PlusIcon className="h-3.5 w-3.5" />
              <span>Add to Enquiry</span>
            </button>
          ) : (
            <div className="flex flex-1 items-center justify-between rounded-full border border-teal-200 bg-teal-50/70 px-2 py-1">
              <button
                type="button"
                onClick={() => setQuantity(product.id, quantity - 1)}
                aria-label="Decrease quantity"
                className="rounded-full bg-white p-1.5 text-slate-700 shadow-sm hover:text-teal-700"
              >
                <MinusIcon className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="text-xs font-bold tabular-nums text-teal-900 hover:underline"
              >
                {quantity} in bag
              </button>
              <button
                type="button"
                onClick={() => setQuantity(product.id, quantity + 1)}
                aria-label="Increase quantity"
                className="rounded-full bg-white p-1.5 text-slate-700 shadow-sm hover:text-teal-700"
              >
                <PlusIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <a
            href={singleProductWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-teal-700 transition-colors hover:border-teal-300 hover:bg-teal-50"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
=======
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700">
            {product.category}
          </span>
          <span className="text-xs font-medium text-slate-500">{product.size}</span>
        </div>

        <h3 className="mt-2.5 text-base font-semibold text-slate-900">
          {product.name}
        </h3>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between">
            <span className="text-lg font-bold text-slate-900">
              ₹{product.retailPrice}
            </span>
            <span className="text-xs text-slate-500">Retail</span>
          </div>

          {product.wholesalePrice && (
            <div className="mt-2 rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-600">
              Wholesale: <span className="font-semibold text-teal-700">₹{product.wholesalePrice}</span>
              {product.minWholesaleQty && (
                <span> · Min {product.minWholesaleQty} pcs</span>
              )}
            </div>
          )}
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
        </div>
      </div>
    </article>
  );
}
