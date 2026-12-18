import { site } from '@/data/site';

/** A wa.me link that opens WhatsApp with a ready message to GoRealty. */
export const whatsapp = (text) => `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const projectEnquiry = (name) => whatsapp(`Hello GoRealty, I would like details of ${name}.`);
