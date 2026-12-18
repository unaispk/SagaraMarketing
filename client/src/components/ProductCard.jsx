export default function ProductCard({ product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex aspect-square items-center justify-center bg-teal-50/50 p-6">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </div>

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
        </div>
      </div>
    </article>
  );
}
