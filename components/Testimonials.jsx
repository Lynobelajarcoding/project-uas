import styled from 'styled-components';

const TestimonialsSection = styled.section`
  padding: 6rem 0;
  background: linear-gradient(135deg, #fff8f0 0%, #ffefd5 100%);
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
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 1.5rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  position: relative;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
  }

  &::before {
    content: '"';
    position: absolute;
    top: -1rem;
    left: 1.5rem;
    font-size: 6rem;
    color: #ffc13b;
    font-family: Georgia, serif;
    line-height: 1;
  }
`;

const Text = styled.p`
  margin-bottom: 1.5rem;
  font-style: italic;
  color: #666;
  position: relative;
  z-index: 1;
`;

const Author = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const Avatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.25rem;
`;

const Info = styled.div`
  h4 {
    margin: 0;
    font-size: 1rem;
    color: #1a1a1a;
  }
`;

const Rating = styled.div`
  color: #ffc13b;
  font-size: 0.875rem;
`;

const testimonials = [
    {
        id: 1,
        name: "Budi Santoso",
        initial: "B",
        text: "Depot Ridho adalah tempat favorit saya untuk makan siang! Nasi goreng spesialnya juara banget, bumbu meresap sempurna dan porsinya mengenyangkan. Harga juga ramah di kantong. Pokoknya recommended!",
        rating: 5
    },
    {
        id: 2,
        name: "Siti Aminah",
        initial: "S",
        text: "Saya suka banget sama rawon daging di Depot Ridho. Dagingnya empuk, kuahnya pekat dan kaya rempah. Rasanya seperti masakan rumah yang bikin kangen. Pelayanannya juga ramah dan cepat.",
        rating: 5
    },
    {
        id: 3,
        name: "Agus Prasetyo",
        initial: "A",
        text: "Sudah langganan di Depot Ridho sejak 2015. Kualitas makanannya konsisten dan tidak pernah mengecewakan. Ayam goreng kremesnya crispy di luar, juicy di dalam. Tempat yang cocok untuk makan keluarga!",
        rating: 5
    }
];

export default function Testimonials() {
    return (
        <TestimonialsSection id="testimonials">
            <div className="container">
                <Title className="fade-in-down">Testimoni Pelanggan</Title>
                <Subtitle className="fade-in">
                    Apa kata mereka yang sudah merasakan kelezatan Depot Ridho
                </Subtitle>

                <Grid>
                    {testimonials.map((testimonial, index) => (
                        <Card key={testimonial.id} className={`fade-in-up stagger-${index + 1}`}>
                            <Text>{testimonial.text}</Text>
                            <Author>
                                <Avatar>{testimonial.initial}</Avatar>
                                <Info>
                                    <h4>{testimonial.name}</h4>
                                    <Rating>
                                        {'⭐'.repeat(testimonial.rating)}
                                    </Rating>
                                </Info>
                            </Author>
                        </Card>
                    ))}
                </Grid>
            </div>
        </TestimonialsSection>
    );
}
