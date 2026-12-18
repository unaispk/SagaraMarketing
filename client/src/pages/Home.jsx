import { Link } from 'react-router-dom';
import products from '../data/products.json';
import { getWhatsAppUrl } from '../config/contact';
import ProductCard from '../components/ProductCard';
import { WhatsAppIcon } from '../components/Icons';

const categories = [...new Set(products.map((p) => p.category))];

export default function Home() {
  const featured = products.slice(0, 3);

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
              </Link>
              <a
                href={getWhatsAppUrl('Hello Sagara Marketing, I would like to enquire about your products.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:border-teal-600 hover:text-teal-700"
              >
                <WhatsAppIcon className="h-4 w-4 text-teal-600" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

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
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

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
          </div>
        </div>
      </section>
    </div>
  );
}
