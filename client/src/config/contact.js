export const CONTACT = {
  businessName: 'Sagara Marketing',
  location: 'Andikkode, Kozhikode, Kerala, India',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919847037781',
  phoneNumber: import.meta.env.VITE_PHONE_NUMBER || '+910000000000',
};

export function getWhatsAppUrl(message = 'Hello Sagara Marketing, I would like to enquire about your cleaning products.') {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function getTelUrl() {
  return `tel:${CONTACT.phoneNumber}`;
}
