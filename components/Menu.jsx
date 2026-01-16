'use client';

import { CardVariant } from 'npm-lyno';
import styled from 'styled-components';

const MenuSection = styled.section`
  padding: 6rem 0;
  background: #fff8f0;
`;

const Title = styled.h2`
  text-align: center;
  margin-bottom: 1rem;
  font-size: 3rem;
  color: #1a1a1a;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  text-align: center;
  font-size: 1.25rem;
  color: #666;
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  justify-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const menuItems = [
  {
    id: 1,
    title: "Nasi Goreng Spesial",
    description: "Nasi goreng dengan bumbu rahasia, telur mata sapi, ayam suwir, dan kerupuk udang",
    price: "Rp 29.000",
    buttonText: "Pesan Sekarang",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Ayam Goreng Kremes",
    description: "Ayam goreng renyah dengan kremesan gurih, sambal terasi, dan lalapan segar mantap lezat",
    price: "Rp 28.000",
    buttonText: "Pesan Sekarang",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=500&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Soto Ayam Lamongan",
    description: "Soto ayam khas Lamongan dengan kuah bening, taburan bawang goreng, dan koya",
    price: "Rp 22.000",
    buttonText: "Pesan Sekarang",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Rawon Daging",
    description: "Rawon daging sapi empuk dengan kuah hitam pekat khas Jawa Timur",
    price: "Rp 30.000",
    buttonText: "Pesan Sekarang",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Es Teh Manis",
    description: "Es teh manis segar dengan kadar gula yang pas",
    price: "Rp 5.000",
    buttonText: "Pesan Sekarang",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&h=300&fit=crop"
  },
  {
    id: 6,
    title: "Es Jeruk Peras",
    description: "Jus jeruk peras asli tanpa pengawet, segar dan kaya vitamin C",
    price: "Rp 8.000",
    buttonText: "Pesan Sekarang",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&h=300&fit=crop"
  }
];

export default function Menu() {
  return (
    <MenuSection id="menu">
      <div className="container">
        <Title className="fade-in-down">Menu Unggulan</Title>
        <Subtitle className="fade-in">
          Pilihan hidangan terbaik kami yang selalu menjadi favorit pelanggan
        </Subtitle>

        <Grid>
          {menuItems.map((item, index) => (
            <div key={item.id} className={`scale-in stagger-${index + 1}`}>
              {/* CardVariant dari npm-lyno dengan button built-in */}
              <CardVariant
                variant="product"
                title={item.title}
                description={item.description}
                price={item.price}
                buttonText={item.buttonText}
                image={item.image}
              />
            </div>
          ))}
        </Grid>
      </div>
    </MenuSection>
  );
}
