'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'react-toastify';
import Image from 'next/image';

import { Sidebar } from '@/components/Sidebar';
import { Button } from '@/components/Button';

import marcos from './assets/marcos.png';
import victoria from './assets/victoria.png';

import styled from 'styled-components';

const PageContainer = styled.div`
  min-height: 100vh;
  background-color: #FFF;

  display: flex;
`;

const MainContent = styled.main`
  flex: 1;

  position: relative;
`;

const Header = styled.div`
  width: 100%;
  background: linear-gradient(90deg, #0048FF 0%, #CC00FF 70%);
  padding-left: 232px;

  position: fixed;
  left: 0px;
  top: 0;
  
  z-index: 9;
`;

const Title = styled.h1`
  margin: 0;

  font-size: 42px;
  font-weight: 400;

  color: #FFF;
`;

const Content = styled.div`
  margin-top: 63px;
  padding: 32px;
  padding-top: 16px;

  display: flex;
  flex-direction: column;
`;

const SpecialistCard = styled.div`
  padding: 24px 0;
  border-bottom: 1px solid #E0E8FF;

  display: flex;
  align-items: center;
  gap: 24px;
`;

const Avatar = styled(Image)`
  width: 90px;
  height: 90px;

  border-radius: 50%;
  object-fit: cover;
  
  flex-shrink: 0;
`;

const PlaceholderAvatar = styled.div`
  width: 90px;
  height: 90px;

  border-radius: 50%;
  background-color: #C4C4C4;

  flex-shrink: 0;
`;

const InfoBox = styled.div`
  flex: 1;

  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Name = styled.h3`
  margin: 0;

  font-size: 20px;
  font-weight: 600;
  color: #6E7BFF;
`;

const Phone = styled.span`
  font-size: 14px;
  color: #666;
`;

const ContactButtonWrapper = styled.div`
  & > button {
    width: auto;
    padding: 12px 32px;
  }
`;

const EmergencyWrapper = styled.div`
  margin-top: 48px;
  padding-bottom: 40px;

  display: flex;
  justify-content: center;
`;

const EmergencyButton = styled.button`
  padding: 16px 48px;
  background-color: #FF0000;
  border-radius: 32px;
  border: none;

  font-size: 18px;
  font-weight: bold;
  color: #FFF;
  
  transition: transform 0.2s, background-color 0.2s;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
    background-color: #D90000;
  }
`;

const ModalOverlay = styled.div`
  background-color: rgba(0, 0, 0, 0.5);
  
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  
  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 1000;
`;

const ModalContent = styled.div`
  width: 100%;
  max-width: 500px;
  padding: 32px;

  background-color: #FFF;
  border-radius: 16px;

  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const ModalTitle = styled.h2`
  margin: 0;

  font-size: 24px;
  text-align: center;
  color: #FF0000;
`;

const ResourceItem = styled.div`
  padding: 16px;

  background-color: #F8F9FA;
  border-left: 4px solid #FF0000;
  border-radius: 0 8px 8px 0;

  display: flex;
  flex-direction: column;

  transition: background-color 0.2s;
  cursor: pointer;

  &:hover {
    background-color: #FFF0F0;
  }
`;

const ResourceName = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #333;
`;

const ResourceDescription = styled.span`
  margin-top: 4px;

  font-size: 14px;
  color: #666;
`;

const CloseModalBtn = styled.button`
  margin-top: 8px;
  background: none;
  border: none;
  
  font-size: 14px;
  text-decoration: underline;
  color: #666;

  cursor: pointer;
`;

const specialistsData = [
  {
    id: 1,
    name: 'Victória Cortopassi',
    phone: '+55 11 97648-8228',
    image: victoria
  },
  {
    id: 2,
    name: 'Marcos Dal Olio',
    phone: '+55 11 97261-3497',
    image: marcos
  },
  {
    id: 3,
    name: 'Rafael',
    phone: '+55 11 97969-6263',
    image: null
  }
];

export default function Especialistas() {
  const { api } = useAuth();

  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [emergencyResources, setEmergencyResources] = useState([]);
  const [loadingEmergency, setLoadingEmergency] = useState(false);

  const handleOpenEmergency = async () => {
    setIsEmergencyModalOpen(true);
    if (emergencyResources.length === 0) {
      setLoadingEmergency(true);
      try {
        const response = await api.get('/resources/emergency');
        if (response.data.success) {
          setEmergencyResources(response.data.data);
        }
      } catch (error) {
        toast.error('Erro ao buscar contatos de emergência.');
      } finally {
        setLoadingEmergency(false);
      }
    }
  };

  const handleContactSpecialist = (phone) => {
    const cleanPhone = phone.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
  };

  const isMobileDevice = () => {
    if (typeof window === 'undefined') return false;
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  };

  const handleEmergencyAction = (resource) => {
    if (resource.type === 'CHAT' || resource.phone.includes('www')) {
      const url = resource.phone.startsWith('http') ? resource.phone : `https://${resource.phone}`;
      window.open(url, '_blank');
      return;
    }

    if (isMobileDevice()) {
      toast.info(`Acionando discador para: ${resource.name}`);
      // eslint-disable-next-line react-hooks/immutability
      window.location.href = `tel:${resource.phone}`;
    } else {
      navigator.clipboard.writeText(resource.phone);
      toast.info(
        <div style={{ padding: '8px 0' }}>
          <strong>Fale com {resource.name}</strong><br />
          Disque <strong style={{ fontSize: '18px' }}>{resource.phone}</strong> no seu celular.<br />
          <span style={{ fontSize: '12px', opacity: 0.8 }}>(Número copiado)</span>
        </div>,
        { autoClose: false }
      );
    }
  };

  return (
    <PageContainer>
      <Sidebar />

      <MainContent>
        <Header>
          <Title>Nossos Especialistas</Title>
        </Header>

        <Content>
          {specialistsData.map((spec) => (
            <SpecialistCard key={spec.id}>
              {spec.image ? (
                <Avatar src={spec.image} alt={spec.name} />
              ) : (
                <PlaceholderAvatar />
              )}

              <InfoBox>
                <Name>{spec.name}</Name>
                <Phone>{spec.phone}</Phone>
              </InfoBox>
              <ContactButtonWrapper>
                <Button onClick={() => handleContactSpecialist(spec.phone)}>
                  Entrar em contato
                </Button>
              </ContactButtonWrapper>
            </SpecialistCard>
          ))}

          <EmergencyWrapper>
            <EmergencyButton onClick={handleOpenEmergency}>
              AJUDA IMEDIATA
            </EmergencyButton>
          </EmergencyWrapper>
        </Content>
      </MainContent>

      {isEmergencyModalOpen && (
        <ModalOverlay onClick={() => setIsEmergencyModalOpen(false)}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalTitle>Canais de Apoio</ModalTitle>

            {loadingEmergency ? (
              <p style={{ textAlign: 'center' }}>Carregando...</p>
            ) : (
              emergencyResources.map((resource) => (
                <ResourceItem key={resource.id} onClick={() => handleEmergencyAction(resource)}>
                  <ResourceName>{resource.name} ({resource.phone})</ResourceName>
                  <ResourceDescription>{resource.description}</ResourceDescription>
                </ResourceItem>
              ))
            )}

            <CloseModalBtn onClick={() => setIsEmergencyModalOpen(false)}>
              Voltar
            </CloseModalBtn>
          </ModalContent>
        </ModalOverlay>
      )}

    </PageContainer>
  );
}