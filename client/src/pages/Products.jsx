import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import products from '../data/products.json';
import ProductCard from '../components/ProductCard';
<<<<<<< HEAD
import { CloseIcon, SearchIcon } from '../components/Icons';
=======
import { SearchIcon } from '../components/Icons';
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5

const categories = ['All', ...new Set(products.map((p) => p.category))];

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category');
  const selectedCategory =
    rawCategory && categories.includes(rawCategory) ? rawCategory : 'All';
  const [query, setQuery] = useState('');
<<<<<<< HEAD
  const [pricingView, setPricingView] = useState('retail');
  const [sortBy, setSortBy] = useState('featured');
=======
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5

  const handleCategoryChange = (category) => {
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
<<<<<<< HEAD
    const list = products.filter((product) => {
=======
    return products.filter((product) => {
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.size.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
<<<<<<< HEAD

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.retailPrice - b.retailPrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.retailPrice - a.retailPrice);
    }
    return list;
  }, [selectedCategory, query, sortBy]);

  return (
    <div>
      {/* Catalog Banner */}
      <section className="border-b border-slate-200/70 bg-hero-mesh">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-block rounded-full border border-teal-200 bg-white/90 px-3 py-1 text-xs font-semibold text-teal-800">
                {products.length} Cleaning Essentials
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Product Catalog
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                Compare retail and wholesale pack pricing, then add items to your WhatsApp enquiry bag.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* Retail / Wholesale Price Preview Switch */}
              <div className="inline-flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
                <button
                  type="button"
                  onClick={() => setPricingView('retail')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    pricingView === 'retail'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Retail View
                </button>
                <button
                  type="button"
                  onClick={() => setPricingView('wholesale')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    pricingView === 'wholesale'
                      ? 'bg-teal-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Wholesale View
                </button>
              </div>

              {/* Search */}
              <div className="relative w-full sm:w-64">
                <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products or sizes..."
                  aria-label="Search products"
                  className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-800 shadow-sm placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-slate-700"
                  >
                    <CloseIcon className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === 'All'
                  ? products.length
                  : products.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-soft'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-300 hover:text-teal-800'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <label htmlFor="sort-products" className="text-xs font-medium text-slate-500">
              Sort:
            </label>
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm focus:border-teal-500 focus:outline-none"
            >
              <option value="featured">Default Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-card">
            <p className="font-display text-lg font-bold text-slate-900">
              No products match your search
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Try clearing your search term or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSortBy('featured');
                handleCategoryChange('All');
              }}
              className="mt-5 rounded-full bg-teal-600 px-5 py-2.5 text-xs font-semibold text-white shadow-soft hover:bg-teal-700"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                highlightWholesale={pricingView === 'wholesale'}
              />
            ))}
          </div>
        )}
      </div>
=======
  }, [selectedCategory, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">Products</h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse retail & wholesale cleaning items from Sagara Marketing.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full rounded-full border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => handleCategoryChange(category)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                active
                  ? 'bg-teal-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-600 hover:text-teal-700'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-sm font-medium text-slate-700">No products match your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              handleCategoryChange('All');
            }}
            className="mt-3 text-sm font-semibold text-teal-700 hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
>>>>>>> 11747dd272a1848ff2edd9d0addc48d6ce659eb5
    </div>
  );
}
