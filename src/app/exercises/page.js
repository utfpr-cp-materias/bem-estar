'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

import styled from 'styled-components';

import { Sidebar } from '@/components/Sidebar';

const PageContainer = styled.div`
  height: 100vh;
  background-color: #FFF;

  display: flex;
`;

const MainContent = styled.main`
  flex: 1;

  padding: 32px;

  overflow-y: auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
`;

const ResourceCard = styled.div`
  height: 240px;
  background-color: #ddd;
  background-image: url(${props => props.$bgImage || 'https://www.donahelena.com.br/wp-content/uploads/2023/05/1584.16_Post_Blog_divulgacao_Unidade_de-Saude_Mental_USM.png'});
  background-size: cover;
  background-position: center;
  
  border-radius: 16px;

  position: relative;
  overflow: hidden;
  
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 24px rgba(0,0,0,0.15);
  }
`;

const CardOverlay = styled.div`
  padding: 40px 24px 20px;
  background: linear-gradient(to top, rgba(110, 123, 255, 0.9) 0%, rgba(0, 0, 0, 0) 100%);
  color: #fff;
  
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
`;

const CardTitleContainer = styled.div`
  display: flex;
  gap: 8px;
`;

const CardTitle = styled.h3`
  flex: 1;
  margin: 0 0 4px 0;

  font-size: 16px;
  font-weight: 600;
`;

const CardType = styled.span`
  font-size: 14px;
  font-weight: 500;
`;

const CardDescription = styled.p`
  margin: 0;
  opacity: 0.8;

  font-size: 14px;
  
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  
  overflow: hidden;
`;

const typeTranslations = {
  ARTICLE: 'Artigo',
  VIDEO: 'Vídeo',
  EXERCISE: 'Exercício',
  AUDIO: 'Áudio',
  BREATHING: 'Respiração',
  MEDITATION: 'Meditação'
};

export default function Exercises() {
  const { api } = useAuth();

  const router = useRouter();

  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResources() {
      try {
        const response = await api.get('/resources?type=EXERCISE');
        if (response.data.success) {
          setResources(response.data.data);
        }
      } catch (error) {
        toast.error('Erro ao carregar os exercícios.');
      } finally {
        setLoading(false);
      }
    }

    fetchResources();
  }, [api]);

  return (
    <PageContainer>
      <Sidebar />

      <MainContent>
        {loading ? (
          <p>Carregando exercícios...</p>
        ) : resources.length === 0 ? (
          <p style={{ color: '#666' }}>Nenhum exercício encontrado no momento.</p>
        ) : (
          <Grid>
            {resources.map((resource) => (
              <ResourceCard
                key={resource.id}
                $bgImage={resource.imageUrl}
                onClick={() => router.push(`/exercises/${resource.id}`)}
              >
                <CardOverlay>
                  <CardTitleContainer>
                    <CardTitle>{resource.title}</CardTitle>
                    <CardType>• {typeTranslations[resource.type] || 'Conteúdo'}</CardType>
                  </CardTitleContainer>

                  <CardDescription>
                    {resource.description || 'Descrição indisponível...'}
                  </CardDescription>
                </CardOverlay>
              </ResourceCard>
            ))}
          </Grid>
        )}
      </MainContent>
    </PageContainer>
  );
}