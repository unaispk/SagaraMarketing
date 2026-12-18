import { Link } from 'react-router-dom';
import products from '../data/products.json';
import { getWhatsAppUrl } from '../config/contact';
import ProductCard from '../components/ProductCard';
<<<<<<< HEAD
import { ArrowRightIcon, CheckIcon, SparkleIcon, WhatsAppIcon } from '../components/Icons';
=======
import { WhatsAppIcon } from '../components/Icons';
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5

const categories = [...new Set(products.map((p) => p.category))];

export default function Home() {
  const featured = products.slice(0, 3);
<<<<<<< HEAD
  const heroProducts = products.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200/60 bg-hero-mesh">
        <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200/80 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-teal-800 shadow-sm backdrop-blur-sm">
              <SparkleIcon className="h-3.5 w-3.5 text-teal-600" />
              <span>Andikkode, Kozhikode · Retail & Wholesale</span>
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Everyday cleaning essentials,{' '}
              <span className="bg-gradient-to-r from-teal-700 to-emerald-600 bg-clip-text text-transparent">
                direct &amp; dependable.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Detergent liquid, herbal handwash, lemon dishwash, detergent powder, and soaps supplied fresh for Kerala households, retail stores, and bulk buyers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-600 to-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:from-teal-700 hover:to-emerald-700"
              >
                <span>Browse Products</span>
                <ArrowRightIcon className="h-4 w-4" />
=======

  return (
    <div>
      <section className="bg-gradient-to-b from-teal-50/70 to-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold text-teal-800">
              Andikkode, Kozhikode · Retail & Wholesale
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Everyday cleaning essentials, direct & dependable.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Detergent liquid, handwash, dishwash liquid, detergent powder, and soaps supplied for households, shops, and bulk buyers across Kozhikode.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="inline-flex items-center justify-center rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700"
              >
                Browse Products
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
              </Link>
              <a
                href={getWhatsAppUrl('Hello Sagara Marketing, I would like to enquire about your products.')}
                target="_blank"
                rel="noopener noreferrer"
<<<<<<< HEAD
                className="inline-flex items-center gap-2 rounded-full border border-slate-300/90 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-sm transition-all hover:border-teal-500 hover:text-teal-700"
=======
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:border-teal-600 hover:text-teal-700"
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
              >
                <WhatsAppIcon className="h-4 w-4 text-teal-600" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
<<<<<<< HEAD

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-slate-200/70 pt-6">
              <div>
                <p className="font-display text-2xl font-bold text-slate-900">{products.length}</p>
                <p className="text-xs font-medium text-slate-500">Core Essentials</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-teal-700">Up to 20%</p>
                <p className="text-xs font-medium text-slate-500">Wholesale Savings</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-slate-900">10+ pcs</p>
                <p className="text-xs font-medium text-slate-500">Bulk Tier Starts</p>
              </div>
            </div>
          </div>

          {/* Showcase Bento Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[2rem] border border-white/80 bg-white/80 p-5 shadow-card-hover backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                    Popular Lineup
                  </p>
                  <p className="mt-0.5 font-display text-lg font-bold text-slate-900">
                    Fresh Batch Stock
                  </p>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                  In Stock
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {heroProducts.map((item) => (
                  <Link
                    key={item.id}
                    to={`/products?category=${encodeURIComponent(item.category)}`}
                    className="group flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-gradient-to-r from-slate-50/70 to-white p-3 transition-all hover:border-teal-200 hover:shadow-sm"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-teal-50/80 p-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-contain transition-transform group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-500">
                        {item.size} · Min {item.minWholesaleQty} bulk
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-extrabold tabular-nums text-slate-900">
                        ₹{item.retailPrice}
                      </p>
                      <p className="text-[11px] font-semibold tabular-nums text-teal-700">
                        ₹{item.wholesalePrice} bulk
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              <Link
                to="/products"
                className="mt-4 flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-teal-800"
              >
                <span>Open full interactive catalog</span>
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
=======
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
          </div>
        </div>
      </section>

<<<<<<< HEAD
      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Departments</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Shop by Category
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            <span>View all</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const sample = products.find((p) => p.category === category);
            const count = products.filter((p) => p.category === category).length;
            return (
              <Link
                key={category}
                to={`/products?category=${encodeURIComponent(category)}`}
                className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-card"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50/80 p-2.5 transition-colors group-hover:bg-teal-100/70">
                  {sample && (
                    <img
                      src={sample.image}
                      alt={category}
                      className="h-full w-full object-contain transition-transform group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="mt-3 text-xs font-bold text-slate-900 sm:text-sm">{category}</p>
                <p className="mt-0.5 text-[11px] font-medium text-slate-500">
                  {count} {count === 1 ? 'item' : 'items'}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">Bestsellers</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
              Featured Products
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            <span>All {products.length} products</span>
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>

=======
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">Categories</h2>
          <Link to="/products" className="text-sm font-medium text-teal-700 hover:underline">
            View all
          </Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {categories.map((category) => (
            <Link
              key={category}
              to={`/products?category=${encodeURIComponent(category)}`}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-teal-600 hover:bg-teal-50 hover:text-teal-700"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">Featured Products</h2>
          <Link to="/products" className="text-sm font-medium text-teal-700 hover:underline">
            All {products.length} products
          </Link>
        </div>
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

<<<<<<< HEAD
      {/* Retail & Wholesale Banner */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-slate-950 via-teal-950 to-emerald-950 p-6 text-white shadow-card-hover sm:p-10">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <span className="inline-block rounded-full bg-teal-400/20 px-3 py-1 text-xs font-semibold text-teal-200">
                Households
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                Retail &amp; Home Supply
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Single-pack cleaning essentials at transparent everyday prices for homes in and around Andikkode.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-teal-100">
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                  <span>No minimum order for retail packs</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Freshly packed liquids, powders &amp; soaps</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-6 backdrop-blur-sm">
              <span className="inline-block rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                Stores &amp; Institutions
              </span>
              <h3 className="mt-3 font-display text-xl font-bold text-white">
                Wholesale &amp; Bulk Orders
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Special wholesale margins for kirana stores, hostels, restaurants, and offices across Kozhikode.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-emerald-100">
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-3.5 w-3.5 text-emerald-300" />
                  <span>Automatic bulk pricing from 10–24 pcs</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-3.5 w-3.5 text-emerald-300" />
                  <span>Build a quote in your bag &amp; send on WhatsApp</span>
                </li>
              </ul>
            </div>
=======
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        <div className="grid gap-4 rounded-2xl border border-teal-100 bg-teal-50/60 p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <h3 className="text-base font-bold text-slate-900">Retail & Home Supply</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Single-pack cleaning essentials at transparent everyday prices.
            </p>
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Wholesale & Bulk Orders</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Special bulk pricing for stores, hostels, and institutions in Kozhikode.
            </p>
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
          </div>
        </div>
      </section>
    </div>
  );
}
