'use client';
import { useCallback, useState } from 'react';
import Header from './Header';
import MobileMenu from './MobileMenu';
import EnquiryPopup from '@/components/forms/EnquiryPopup';

/** Header, phone menu and the Enquire now popup, on every page. */
export default function SiteChrome({ home = false, active }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <Header home={home} active={active} onOpenMenu={() => setOpen(true)} />
      <MobileMenu home={home} active={active} open={open} onClose={close} />
      <EnquiryPopup />
    </>
  );
}
