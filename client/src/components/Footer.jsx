import { Link } from 'react-router-dom';
import { CONTACT, getTelUrl, getWhatsAppUrl } from '../config/contact';
import { PhoneIcon, WhatsAppIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">{CONTACT.businessName}</h2>
            <p className="mt-2 text-sm text-slate-600">
              Quality detergent liquid, handwash, dishwash liquid, detergent powder, and soaps for homes and businesses.
            </p>
            <p className="mt-2 text-sm text-slate-500">{CONTACT.location}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-teal-700">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-teal-700">
                  Products Catalog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Contact Us</h3>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={getTelUrl()}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-teal-600 hover:text-teal-700"
              >
                <PhoneIcon className="h-4 w-4 text-teal-600" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-4 py-2 text-sm font-medium text-white hover:bg-teal-700"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {CONTACT.businessName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
