'use client';
import { useCallback, useEffect, useState } from 'react';
import Header from './Header';
import MobileMenu from './MobileMenu';
import ContactBar from './ContactBar';
import EnquiryPopup from '@/components/forms/EnquiryPopup';
import PrivateBooking from '@/components/forms/PrivateBooking';
import { site } from '@/data/site';
import { rememberVisit } from '@/lib/leads';

/** Header, phone menu, the phone contact bar and the Enquire now popup, on every page. HNI Connect has its own. */
export default function SiteChrome({ home = false, active, project }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  useEffect(rememberVisit, []); // note where the visitor came from (UTM tags, ad clicks) for the CRM
  return (
    <>
      <Header home={home} active={active} onOpenMenu={() => setOpen(true)} />
      <MobileMenu home={home} active={active} open={open} onClose={close} />
      <ContactBar project={project} />
      {active === 'hni' && site.bookingUrl && <PrivateBooking />}
      <EnquiryPopup />
    </>
  );
}
