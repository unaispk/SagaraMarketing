import { Link } from 'react-router-dom';
import { CONTACT, getTelUrl, getWhatsAppUrl } from '../config/contact';
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="border-t border-teal-950/10 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 text-xs font-extrabold text-slate-950">
                SM
              </span>
              <h2 className="font-display text-lg font-bold text-white">
                {CONTACT.businessName}
              </h2>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Quality detergent liquid, handwash, dishwash liquid, detergent powder, and cleaning soaps supplied for households and bulk buyers.
            </p>
            <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-teal-300">
              <MapPinIcon className="h-3.5 w-3.5" />
              <span>{CONTACT.location}</span>
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 transition-colors hover:text-teal-300">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-slate-300 transition-colors hover:text-teal-300"
                >
                  Full Product Catalog
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Detergent%20Liquid"
                  className="text-slate-300 transition-colors hover:text-teal-300"
                >
                  Detergent Liquid
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Handwash"
                  className="text-slate-300 transition-colors hover:text-teal-300"
                >
                  Handwash & Soaps
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Direct Orders & Bulk Quotes
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Reach us directly for retail packs, shop replenishment, or hostel & institutional rates.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={getTelUrl()}
                className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-teal-400 hover:text-teal-300"
              >
                <PhoneIcon className="h-3.5 w-3.5 text-teal-400" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-all hover:from-teal-400 hover:to-emerald-400"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {CONTACT.businessName}. All rights reserved.
          </span>
          <span>Andikkode · Kozhikode · Kerala</span>
        </div>
      </div>
    </footer>
  );
}
