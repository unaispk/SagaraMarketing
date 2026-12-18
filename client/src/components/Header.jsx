import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CONTACT, getTelUrl, getWhatsAppUrl } from '../config/contact';
import { useCart } from '../context/CartContext';
import { CartIcon, CloseIcon, MapPinIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { summary, setIsDrawerOpen } = useCart();

  const navLinkClass = ({ isActive }) =>
    `rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
      isActive
        ? 'bg-teal-50 text-teal-800 ring-1 ring-teal-200/80'
        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div className="hidden border-b border-teal-900/5 bg-gradient-to-r from-teal-950 via-teal-900 to-emerald-900 px-4 py-1.5 text-xs text-teal-100 sm:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPinIcon className="h-3.5 w-3.5 text-emerald-300" />
            <span>Andikkode, Kozhikode · Direct Retail & Bulk Wholesale Supply</span>
          </span>
          <span className="text-teal-200/90">Save up to 20% on minimum wholesale packs</span>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="group flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-sm font-extrabold tracking-tight text-white shadow-soft transition-transform group-hover:scale-105">
            SM
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-base font-bold tracking-tight text-slate-900 sm:text-lg">
              {CONTACT.businessName}
            </p>
            <p className="hidden truncate text-[11px] font-medium text-slate-500 sm:block">
              Cleaning Essentials · Kozhikode
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-slate-50/80 p-1 md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/products" className={navLinkClass}>
            Products
          </NavLink>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <a
            href={getTelUrl()}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-all hover:border-teal-300 hover:bg-teal-50/50 hover:text-teal-800"
          >
            <PhoneIcon className="h-3.5 w-3.5 text-teal-600" />
            <span>Call</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-teal-600 to-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-soft transition-all hover:from-teal-700 hover:to-emerald-700"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Open enquiry bag"
            className="relative inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition-all hover:border-teal-300 hover:bg-teal-50/60 hover:text-teal-800"
          >
            <CartIcon className="h-4 w-4" />
            <span
              className={`absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold text-white transition-transform ${
                summary.totalCount > 0 ? 'scale-100 bg-emerald-600' : 'bg-slate-400'
              }`}
            >
              {summary.totalCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:bg-slate-50 md:hidden"
          >
            {menuOpen ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1.5">
            <NavLink
              to="/"
              end
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                  isActive ? 'bg-teal-50 text-teal-800' : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                  isActive ? 'bg-teal-50 text-teal-800' : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              Products Catalog
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}
