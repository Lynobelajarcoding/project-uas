import styled from 'styled-components';

const GallerySection = styled.section`
  padding: 6rem 0;
  background: white;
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
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Item = styled.div`
  position: relative;
  height: 300px;
  border-radius: 1rem;
  overflow: hidden;
  cursor: pointer;
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.2) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover::before {
    opacity: 1;
  }

  &:hover {
    transform: scale(1.05);
    transition: transform 0.3s ease;
  }

  &:hover > div {
    transform: translateY(0);
  }
`;

const Overlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1.5rem;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  color: white;
  transform: translateY(100%);
  transition: transform 0.3s ease;
`;

const galleryItems = [
    { id: 1, icon: "🍜", title: "Hidangan Berkualitas" },
    { id: 2, icon: "🏪", title: "Suasana Depot" },
    { id: 3, icon: "👨‍🍳", title: "Chef Profesional" },
    { id: 4, icon: "🍲", title: "Menu Spesial" },
    { id: 5, icon: "🥘", title: "Masakan Tradisional" },
    { id: 6, icon: "😋", title: "Pelanggan Puas" }
];

export default function Gallery() {
    return (
        <GallerySection id="gallery">
            <div className="container">
                <Title className="fade-in-down">Galeri Kami</Title>
                <Subtitle className="fade-in">
                    Dokumentasi hidangan lezat dan suasana Depot Ridho
                </Subtitle>

                <Grid>
                    {galleryItems.map((item, index) => (
                        <Item key={item.id} className={`fade-in stagger-${index + 1}`}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', fontSize: '5rem' }}>
                                {item.icon}
                            </div>
                            <Overlay>
                                <h4>{item.title}</h4>
                            </Overlay>
                        </Item>
                    ))}
                </Grid>
            </div>
        </GallerySection>
    );
}
