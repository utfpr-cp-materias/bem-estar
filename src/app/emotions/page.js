'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

import { Sidebar } from '@/components/Sidebar';

import sadIcon from './assets/sad.svg';
import sickIcon from './assets/sick.svg';
import neutralIcon from './assets/neutral.svg';
import smileIcon from './assets/smile.svg';
import happyIcon from './assets/happy.svg';

import styled from 'styled-components';

const PageContainer = styled.div`
  height: 100vh;
  background-color: #FFF;

  display: flex;
`;

const MainContent = styled.main`
  flex: 1;

  display: flex;
  flex-direction: column;
  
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

const ListContainer = styled.div`
  flex: 1;

  display: flex;
  flex-direction: column;
  gap: 16px;
  
  overflow-y: auto;
`;

const EntryCard = styled.div`
  padding: 16px;
  background-color: #FFF;
  border-bottom: 2px solid #C3B6FA59;

  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const EntryInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const EntryHeader = styled.div`
  font-size: 18px;
  font-weight: 400;
  color: #6E7BFF;
`;

const EntryNotes = styled.p`
  margin: 0;

  font-size: 14px;
  color: #666;
  
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const EntryEmotion = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const AddButton = styled.button`
  height: 64px;
  width: 64px;

  border-radius: 50%;
  border: none;
  background-color: #6E7BFF;

  position: absolute;
  bottom: 40px;
  right: 40px;

  font-size: 32px;
  color: #FFF;

  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow: 0 4px 12px rgba(110, 123, 255, 0.4);

  transition: transform 0.2s;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
  }
`;

const getMoodIcon = (score) => {
  if (score <= 2) return sadIcon;
  if (score <= 4) return sickIcon;
  if (score <= 6) return neutralIcon;
  if (score <= 8) return smileIcon;
  return happyIcon;
};

// quebra a resposta da api em data, titulo e descrição
const formatEntryData = (entry) => {
  const dateString = entry.date.split('T')[0];
  const [year, month, day] = dateString.split('-');
  const formattedDate = `${day}/${month}/${year}`;

  let title = 'Entrada';
  let description = entry.notes || 'Sem detalhes.';

  if (entry.notes && entry.notes.startsWith('[')) {
    const closingBracketIndex = entry.notes.indexOf(']');
    if (closingBracketIndex !== -1) {
      title = entry.notes.substring(1, closingBracketIndex);
      description = entry.notes.substring(closingBracketIndex + 1).trim();
    }
  }

  return { formattedDate, title, description };
};

export default function Emotions() {
  const { api } = useAuth();

  const router = useRouter();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const response = await api.get('/emotions/checkin/history?days=30');
        if (response.data.success) {
          setHistory(response.data.data);
        }
      } catch (error) {
        toast.error('Erro ao carregar o histórico de entradas.');
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, [api]);

  return (
    <PageContainer>
      <Sidebar />

      <MainContent>
        <Header>
          <Title>Suas Entradas</Title>
        </Header>

        <Content>
          <ListContainer>
            {loading ? (
              <p>Carregando histórico...</p>
            ) : history.length === 0 ? (
              <p style={{ color: '#999' }}>Nenhuma entrada registrada. Comece a escrever seu diário!</p>
            ) : (
              history.map((entry) => {
                const { formattedDate, title, description } = formatEntryData(entry);
                const iconSrc = getMoodIcon(entry.overallMood);

                return (
                  <EntryCard key={entry.id}>
                    <EntryInfo>
                      <EntryHeader>{formattedDate} - {title}</EntryHeader>
                      <EntryNotes>{description}</EntryNotes>
                    </EntryInfo>
                    <EntryEmotion>
                      <Image
                        src={iconSrc}
                        alt={`Humor ${entry.overallMood}`}
                        width={48}
                        height={48}
                      />
                    </EntryEmotion>
                  </EntryCard>
                );
              })
            )}
          </ListContainer>

          <AddButton onClick={() => router.push('/emotions/new')}>+</AddButton>
        </Content>

      </MainContent>
    </PageContainer>
  );
}