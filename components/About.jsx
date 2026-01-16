import styled, { keyframes } from 'styled-components';

const rotate = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

const AboutSection = styled.section`
  padding: 6rem 0;
  background: white;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ImagePlaceholder = styled.div`
  width: 100%;
  height: 500px;
  border-radius: 1.5rem;
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
  box-shadow: 0 20px 40px rgba(255, 107, 53, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: white;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    animation: ${rotate} 20s linear infinite;
  }
`;

const Content = styled.div`
  h2 {
    margin-bottom: 1.5rem;
    color: #1a1a1a;
  }

  p {
    font-size: 1.125rem;
    line-height: 1.8;
    color: #666;
    margin-bottom: 1.5rem;
  }
`;

const Features = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Feature = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
`;

const Icon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
`;

const FeatureText = styled.div`
  h4 {
    font-size: 1.125rem;
    margin-bottom: 0.25rem;
    color: #1a1a1a;
  }

  p {
    font-size: 0.875rem;
    color: #999;
    margin: 0;
  }
`;

export default function About() {
    return (
        <AboutSection id="about">
            <div className="container">
                <Grid>
                    <ImagePlaceholder className="slide-in-left">
                        🍜
                    </ImagePlaceholder>
                    <Content className="slide-in-right">
                        <h2>Tentang Depot Ridho</h2>
                        <p>
                            Depot Ridho adalah usaha kuliner keluarga yang telah melayani masyarakat sejak 2010.
                            Kami berdedikasi untuk menghadirkan masakan Indonesia autentik dengan cita rasa yang
                            menggugah selera dan harga yang terjangkau.
                        </p>
                        <p>
                            Setiap hidangan kami dibuat dengan bahan-bahan pilihan dan bumbu-bumbu tradisional
                            yang diracik dengan penuh cinta. Kami percaya bahwa makanan yang baik dimulai dari
                            bahan yang berkualitas dan pengolahan yang teliti.
                        </p>

                        <Features>
                            <Feature className="fade-in stagger-1">
                                <Icon>✨</Icon>
                                <FeatureText>
                                    <h4>Bahan Berkualitas</h4>
                                    <p>Selalu fresh & pilihan terbaik</p>
                                </FeatureText>
                            </Feature>

                            <Feature className="fade-in stagger-2">
                                <Icon>👨‍🍳</Icon>
                                <FeatureText>
                                    <h4>Chef Berpengalaman</h4>
                                    <p>15+ tahun di bidang kuliner</p>
                                </FeatureText>
                            </Feature>

                            <Feature className="fade-in stagger-3">
                                <Icon>💰</Icon>
                                <FeatureText>
                                    <h4>Harga Terjangkau</h4>
                                    <p>Kualitas premium, harga ramah</p>
                                </FeatureText>
                            </Feature>

                            <Feature className="fade-in stagger-4">
                                <Icon>🏠</Icon>
                                <FeatureText>
                                    <h4>Suasana Nyaman</h4>
                                    <p>Tempat yang asri & bersih</p>
                                </FeatureText>
                            </Feature>
                        </Features>
                    </Content>
                </Grid>
            </div>
        </AboutSection>
    );
}
