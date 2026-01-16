import styled from 'styled-components';

const ContactSection = styled.section`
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
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  margin-top: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const Item = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
`;

const Icon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 1rem;
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  color: white;
  flex-shrink: 0;
`;

const Details = styled.div`
  h3 {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
    color: #1a1a1a;
  }

  p {
    color: #666;
    margin: 0;
  }
`;

const Map = styled.div`
  height: 400px;
  border-radius: 1.5rem;
  background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
  box-shadow: 0 20px 40px rgba(255, 107, 53, 0.3);
`;

const contactInfo = [
    {
        id: 1,
        icon: "📍",
        title: "Alamat",
        details: ["Jl. Merdeka No. 123, Surabaya", "Jawa Timur 60119, Indonesia"]
    },
    {
        id: 2,
        icon: "📞",
        title: "Telepon",
        details: ["(031) 1234-5678", "+62 812-3456-7890 (WhatsApp)"]
    },
    {
        id: 3,
        icon: "⏰",
        title: "Jam Buka",
        details: ["Setiap Hari", "08:00 - 22:00 WIB"]
    },
    {
        id: 4,
        icon: "📧",
        title: "Email",
        details: ["info@depotridho.com", "order@depotridho.com"]
    }
];

export default function Contact() {
    return (
        <ContactSection id="contact">
            <div className="container">
                <Title className="fade-in-down">Hubungi Kami</Title>
                <Subtitle className="fade-in">
                    Kunjungi kami atau hubungi untuk informasi lebih lanjut
                </Subtitle>

                <Grid>
                    <Info>
                        {contactInfo.map((item, index) => (
                            <Item key={item.id} className={`slide-in-left stagger-${index + 1}`}>
                                <Icon>{item.icon}</Icon>
                                <Details>
                                    <h3>{item.title}</h3>
                                    {item.details.map((detail, i) => (
                                        <p key={i}>{detail}{i < item.details.length - 1 && <br />}</p>
                                    ))}
                                </Details>
                            </Item>
                        ))}
                    </Info>

                    <Map className="slide-in-right">
                        🗺️
                    </Map>
                </Grid>
            </div>
        </ContactSection>
    );
}
