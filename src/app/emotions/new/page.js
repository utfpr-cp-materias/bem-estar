'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

import { Sidebar } from '@/components/Sidebar';
import { Button } from '@/components/Button';

import sadIcon from '../assets/sad.svg';
import sickIcon from '../assets/sick.svg';
import neutralIcon from '../assets/neutral.svg';
import smileIcon from '../assets/smile.svg';
import happyIcon from '../assets/happy.svg';

import styled from 'styled-components';

const PageContainer = styled.div`
  height: 100vh;
  background-color: #FFF;
  
  display: flex;
`;

const MainContent = styled.main`
  flex: 1;

  padding: 40px;
  
  display: flex;
  flex-direction: column;
  
  overflow-y: auto;
  overflow-x: hidden;
`;

const TitleInput = styled.input`
  width: 100%;
  margin-bottom: 40px;

  border: none;
  outline: none;
  
  font-size: 32px;
  font-weight: 500;
  color: #333;

  &::placeholder {
    color: #333;
  }
`;

const MoodCard = styled.div`
  margin-bottom: 32px;
  padding: 32px;

  background-color: #F8F9FA;
  border-radius: 16px;
`;

const MoodLabel = styled.p`
  margin: 0 0 24px 0;

  font-size: 16px;
  color: #6E7BFF;
`;

const MoodIconsRow = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
`;

const MoodButton = styled.button`
  background: none;
  border: none;
  opacity: ${(props) => (props.$selected ? 1 : 0.4)};
  
  transition: transform 0.2s;
  cursor: pointer;

  &:hover {
    transform: scale(1.1);
    opacity: 0.8;
  }

  ${(props) => props.$selected && `
    transform: scale(1.2);
  `}
`;

const TextArea = styled.textarea`
  flex: 1;
  
  min-height: 200px;
  border: none;
  outline: none;
  
  font-size: 16px;
  font-family: inherit;
  color: #666;
  
  resize: none;
  
  &::placeholder {
    color: #999;
  }
`;

const Footer = styled.div`
  padding-top: 24px;

  display: flex;
  justify-content: flex-end;
`;

export default function NewEmotion() {
  const { api } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    overallMood: null,
    notes: '',
  });

  const moodOptions = [
    { score: 1, src: sadIcon, alt: 'Triste' },
    { score: 3, src: sickIcon, alt: 'Doente/Chateado' },
    { score: 5, src: neutralIcon, alt: 'Neutro' },
    { score: 7, src: smileIcon, alt: 'Sorrindo' },
    { score: 10, src: happyIcon, alt: 'Feliz' }
  ];

  const handleSave = async () => {
    if (!formData.overallMood) {
      toast.warning('Por favor, selecione seu humor antes de salvar.');
      return;
    }

    setLoading(true);
    try {
      const finalNotes = formData.title
        ? `[${formData.title}] ${formData.notes}`
        : formData.notes;

      const response = await api.post('/emotions/checkin', {
        overallMood: formData.overallMood,
        notes: finalNotes,
      });

      if (response.data.success) {
        toast.success('Entrada salva com sucesso!');
        router.push('/emotions');
      }
    } catch (error) {
      toast.error('Erro ao salvar sua entrada.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer>
      <Sidebar />
      <MainContent>

        <TitleInput
          placeholder="Título"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />

        <MoodCard>
          <MoodLabel>Como está seu humor hoje?</MoodLabel>
          <MoodIconsRow>
            {moodOptions.map((mood) => (
              <MoodButton
                key={mood.score}
                $selected={formData.overallMood === mood.score}
                onClick={() => setFormData({ ...formData, overallMood: mood.score })}
              >
                <Image
                  src={mood.src}
                  alt={mood.alt}
                  width={48}
                  height={48}
                  priority
                />
              </MoodButton>
            ))}
          </MoodIconsRow>
        </MoodCard>

        <TextArea
          placeholder="Ainda não tem nada aqui... mas você pode começar quando quiser..."
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
        />

        <Footer>
          <Button
            onClick={handleSave}
            disabled={loading}
            style={{ width: 'auto', padding: '12px 48px' }}
          >
            {loading ? 'Salvando...' : 'Salvar'}
          </Button>
        </Footer>

      </MainContent>
    </PageContainer>
  );
}