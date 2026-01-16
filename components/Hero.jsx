'use client';

import { ButtonVariant } from 'npm-lyno';
import styled from 'styled-components';

const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ffc13b 100%);
  overflow: hidden;
  padding: 4rem 0;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: 
      radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 10;
  text-align: center;
  max-width: 900px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const Title = styled.h1`
  font-size: 4.5rem;
  font-weight: 800;
  color: white;
  margin-bottom: 1.5rem;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  letter-spacing: -0.02em;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.95);
  margin-bottom: 3rem;
  font-weight: 400;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 1.125rem;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
  }
`;

export default function Hero() {
  return (
    <HeroSection>
      <HeroContent className="fade-in-up">
        <Title>Depot Ridho</Title>
        <Subtitle>
          Cita Rasa Autentik Masakan Indonesia yang Menggugah Selera
        </Subtitle>
        <ButtonGroup>
          <ButtonVariant
            variant="primary"
            bgColor="black"
            onClick={() => window.location.href = '#menu'}
          >
            Lihat Menu
          </ButtonVariant>
          <ButtonVariant
            variant="outline"
            color="white"
            onClick={() => window.location.href = '#contact'}
          >
            Hubungi Kami
          </ButtonVariant>
        </ButtonGroup>
      </HeroContent>
    </HeroSection>
  );
}
