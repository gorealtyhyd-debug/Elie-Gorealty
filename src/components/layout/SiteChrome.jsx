'use client';
import { useCallback, useState } from 'react';
import Header from './Header';
import MobileMenu from './MobileMenu';

/** Header and phone menu together, sharing the menu's open state. */
export default function SiteChrome({ home = false, active }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  return (
    <>
      <Header home={home} active={active} onOpenMenu={() => setOpen(true)} />
      <MobileMenu home={home} active={active} open={open} onClose={close} />
    </>
  );
}
