'use client';

import { FooterVariant } from 'npm-lyno';

export default function Footer() {
  const companyLinks = [
    { label: "Tentang Kami", href: "#about" },
    { label: "Testimoni", href: "#testimonials" },
    { label: "Galeri", href: "#gallery" },
    { label: "Kontak", href: "#contact" }
  ];

  const productLinks = [
    { label: "Makanan", href: "#menu" },
    { label: "Minuman", href: "#menu" },
    { label: "Paket Hemat", href: "#menu" },
    { label: "Menu Spesial", href: "#menu" }
  ];

  const legalLinks = [ // Headers will show as "Legal" in FooterVariant
    { label: "Delivery", href: "#contact" },
    { label: "Catering", href: "#contact" },
    { label: "Reservasi", href: "#contact" },
    { label: "Takeaway", href: "#contact" }
  ];

  return (
    <FooterVariant
      variant="multi-column"
      companyName="Depot Ridho"
      year={new Date().getFullYear()}
      description="Menghadirkan cita rasa autentik masakan Indonesia dengan kualitas terbaik dan harga terjangkau sejak 2010."
      socialLinks={{
        facebook: "#",
        twitter: "#",
        instagram: "#"
      }}
      companyLinks={companyLinks}
      productLinks={productLinks}
      legalLinks={legalLinks}
    />
  );
}
