'use client';

export const runtime = 'edge';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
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
  
  overflow-y: auto;
`;

const HeaderArea = styled.div`
  padding: 32px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  & > button {
    width: auto;
  }
`;

const Title = styled.h1`
  margin: 0;

  font-size: 42px;
  font-weight: 400;
  color: #6E7BFF;
`;

const ResourceImage = styled.img`
  width: 100%;
  height: 300px;

  object-fit: cover;
`;

const ContentArea = styled.div`
  padding: 40px;
`;

const TextBody = styled.div`
  font-size: 16px;
  line-height: 1.6;
  color: #333;
  
  p {
    margin-bottom: 16px;
    white-space: pre-wrap;
  }
`;

export default function ResourcePost() {
  const { id } = useParams();
  const router = useRouter();
  const { api } = useAuth();

  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    async function fetchResource() {
      try {
        const response = await api.get(`/resources/${id}`);
        if (response.data.success) {
          setResource(response.data.data);
        }
      } catch (error) {
        toast.error('Erro ao carregar o conteúdo.');
      } finally {
        setLoading(false);
      }
    }

    fetchResource();
  }, [id, api]);

  if (loading) {
    return (
      <PageContainer>
        <Sidebar />
        <MainContent style={{ justifyContent: 'center', alignItems: 'center' }}>
          <p>Carregando conteúdo...</p>
        </MainContent>
      </PageContainer>
    );
  }

  if (!resource) {
    return (
      <PageContainer>
        <Sidebar />
        <MainContent style={{ justifyContent: 'center', alignItems: 'center' }}>
          <p>Conteúdo não encontrado.</p>
          <Button onClick={() => router.back()} style={{ width: 'auto', marginTop: '16px' }}>
            Voltar
          </Button>
        </MainContent>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Sidebar />
      <MainContent>
        <HeaderArea>
          <Title>{resource.title}</Title>
          <Button variant="link" onClick={() => router.back()}>
            Voltar
          </Button>
        </HeaderArea>

        <ResourceImage
          src={resource.imageUrl || 'https://www.donahelena.com.br/wp-content/uploads/2023/05/1584.16_Post_Blog_divulgacao_Unidade_de-Saude_Mental_USM.png'}
          alt={resource.title}
        />

        <ContentArea>
          <TextBody>
            <p>{resource.content || resource.description}</p>
          </TextBody>
        </ContentArea>
      </MainContent>
    </PageContainer>
  );
}