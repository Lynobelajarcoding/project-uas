'use client';

import { HeaderVariant } from 'npm-lyno';

export default function Navbar() {
  const menuItems = [
    { label: "Beranda", href: "#" },
    { label: "Tentang", href: "#about" },
    { label: "Menu", href: "#menu" },
    { label: "Galeri", href: "#gallery" },
    { label: "Testimoni", href: "#testimonials" }
  ];

  return (
    <HeaderVariant
      variant="modern"
      logo="🍜 Depot Ridho"
      menuItems={menuItems}
      cartCount={0}
      showSearch={false}
    />
  );
}
