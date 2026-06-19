'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'react-toastify';

import { Sidebar } from '@/components/Sidebar';
import { Button } from '@/components/Button';

import styled from 'styled-components';

const PageContainer = styled.div`
  min-height: 100vh;
  background-color: #FFF;

  display: flex;
`;

const MainContent = styled.main`
  flex: 1;

  display: flex;
  flex-direction: column;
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

const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
`;

const SupportTitle = styled.h2`
  margin: 0;

  font-size: 28px;
  font-weight: 400;
  color: #6E7BFF;
`;

const SupportSubtitle = styled.p`
  margin: 0;

  font-size: 16px;
  color: #666;
`;

const Form = styled.form`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Label = styled.label`
  margin-top: 32px;

  font-size: 16px;
  color: #666;
`;

const TextArea = styled.textarea`
  min-height: 160px;
  padding: 16px;

  border: 1px solid #6E7BFF;
  border-radius: 8px;
  
  font-size: 16px;
  font-family: inherit;
  color: #333;
  
  outline: none;
  resize: vertical;

  &:focus {
    box-shadow: 0 0 0 2px rgba(110, 123, 255, 0.3);
  }
`;

const SubmitWrapper = styled.div`
  align-self: flex-end;
  margin-top: 8px;
  
  & > button {
    width: auto;
    padding: 12px 48px;
  }
`;

export default function Support() {
  const { api } = useAuth();

  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (message.trim().length < 5) {
      toast.warning('Por favor, explique com pelo menos 5 caracteres.');
      return;
    }

    if (message.length > 2000) {
      toast.warning('Sua mensagem está muito longa (máx. 2000 caracteres).');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/support', { message: message.trim() });

      if (response.status === 201 || response.data?.success) {
        toast.success('Mensagem enviada com sucesso! Agradecemos o contato.');
        setMessage('');
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao enviar a mensagem. Tente novamente mais tarde.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <Sidebar />

      <MainContent>
        <Header>
          <Title>Suporte</Title>
        </Header>

        <Content>
          <HeaderText>
            <SupportTitle>Encontrou um problema?</SupportTitle>

            <SupportSubtitle>Entre em contato para nos avisar!</SupportSubtitle>
          </HeaderText>

          <Form onSubmit={handleSubmit}>
            <Label htmlFor="support-message">Explique o que aconteceu</Label>
            <TextArea
              id="support-message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <SubmitWrapper>
              <Button type="submit" disabled={loading}>
                {loading ? 'Enviando...' : 'Enviar'}
              </Button>
            </SubmitWrapper>
          </Form>
        </Content>
      </MainContent>
    </PageContainer>
  );
}