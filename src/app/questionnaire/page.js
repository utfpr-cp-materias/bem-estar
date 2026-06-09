'use client';

import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

import { Button } from '@/components/Button';
import { ReportFeedback } from '@/components/ReportFeedback';

import styled, { css } from 'styled-components';

const Main = styled.main`
  background-color: #ffffff;
  min-height: 100vh;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 24px;
`;

const Card = styled.div`
  padding: 40px 32px;
  width: 100%;
  max-width: 400px;
  min-height: 400px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const IntroWrapper = styled.div`
  position: relative;

  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  
  margin-bottom: 40px; 
  padding: 40px 0; 
`;

const GlowCircle = styled.div`
  position: absolute;
  width: 280px;  
  height: 280px;
  
  background: radial-gradient(50% 50% at 50% 50%, rgba(179, 92, 255, 0.34) 0%, rgba(115, 115, 115, 0) 100%);
  
  border-radius: 50%;
  z-index: 0;
  pointer-events: none; 
`;

const IntroText = styled.h2`
  font-size: 24px;
  font-weight: 400;
  color: #6E7BFF;
  text-align: center;
  z-index: 1;  
  margin: 0;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: 400;
  text-align: center;
  color: #000;
  
  margin-bottom: 8px;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: #6E7BFF;
  text-align: center;

  margin-bottom: 32px;
`;

const ProgressContainer = styled.div`
  width: 100%;
  max-width: calc(100% - 64px);
  height: 8px;
  background-color: #D9D9D9;
  
  border-radius: 4px;
  
  position: absolute;
  top: 40px;
`;

const ProgressFill = styled.div`
  width: ${(props) => props.$percentage}%;
  height: 100%;
  background-color: #6E7BFF;

  border-radius: 4px;
  
  transition: width 0.3s ease;
`;

const SliderWrapper = styled.div`
  width: 100%;
`;

const StyledSlider = styled.input`
  width: 100%;
  accent-color: #6E7BFF;
  cursor: pointer;
`;

const ScaleMarks = styled.div`
  display: flex;
  justify-content: space-between;

  font-size: 12px;
  color: #6E7BFF;
`;

const Actions = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  text-align: center;

  ${({ $isQuestion }) => $isQuestion && css`
    margin-top: 30px;
  `}
`;

export default function Questionnaire() {
  const router = useRouter();

  const { api, isAuthenticated, loadingAuth } = useAuth();

  const [step, setStep] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (loadingAuth) return;

    if (!isAuthenticated) {
      toast.error('Você precisa estar logado!');
      router.push('/');
      return;
    }

    async function fetchQuestions() {
      try {
        const response = await api.get('/questionnaire/questions');

        if (response.data.success) {
          setQuestions(response.data.data);

          const initialAnswers = {};
          response.data.data.forEach(q => {
            initialAnswers[q.id] = 5;
          });
          setAnswers(initialAnswers);
        }
      } catch (error) {
        toast.error('Erro ao buscar perguntas.');

        if (error.response?.status === 401) {
          router.push('/');
        }
      }
    }

    fetchQuestions();
  }, [loadingAuth, isAuthenticated, router, api]);

  const handleNext = async () => {
    if (step === questions.length) {
      submitAnswers();
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const submitAnswers = async () => {
    setLoading(true);
    try {
      const payload = {
        answers: Object.entries(answers).map(([questionId, value]) => ({
          questionId,
          value
        }))
      };

      const response = await api.post('/questionnaire/submit', payload);

      if (response.data?.data?.report) {
        setReportData(response.data.data.report);
      }

      setStep(questions.length + 1);
    } catch (error) {
      toast.error('Erro ao salvar as respostas.');
    } finally {
      setLoading(false);
    }
  };

  const finishQuestionnaire = () => {
    router.push('/home');
  };

  if (loadingAuth) {
    return (
      <Main>
        <Card>
          <Title>Carregando...</Title>
        </Card>
      </Main>
    );
  }

  // Tela intro questionario 
  if (step === 0) {
    return (
      <Main>
        <Card>
          <IntroWrapper>
            <GlowCircle />
            <IntroText>
              antes da gente começar...<br />
              posso te conhecer melhor?
            </IntroText>
          </IntroWrapper>

          <Actions>
            <Button onClick={handleNext}>SEGUIR ➔</Button>
            <Button onClick={() => router.push('/')} variant="link">Voltar</Button>
          </Actions>
        </Card>
      </Main>
    );
  }

  // Tela final questionario
  if (step === questions.length + 1) {
    return (
      <Main>
        <Card>
          <IntroWrapper>
            <GlowCircle />
            <IntroText>
              Obrigado por confiar em mim.
            </IntroText>
          </IntroWrapper>

          <Actions>
            <Button onClick={() => setStep(questions.length + 2)}>SEGUIR ➔</Button>
            <Button onClick={handleBack} variant="link">Voltar</Button>
          </Actions>
        </Card>
      </Main>
    );
  }

  // Tela de Feedback
  if (step === questions.length + 2) {
    return (
      <ReportFeedback
        report={reportData}
        onNavigateToSpace={finishQuestionnaire}
        onGoBack={() => setStep(questions.length + 1)}
      />
    );
  }

  // Tela questionario - perguntas
  const currentQuestionIndex = step - 1;
  const question = questions[currentQuestionIndex];

  if (!question) return null;

  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

  const scaleNumbers = [];
  for (let i = question.minValue; i <= question.maxValue; i++) {
    scaleNumbers.push(<span key={i}>{i}</span>);
  }

  return (
    <Main>
      <Card style={{ position: 'relative', paddingTop: '80px' }}>
        <ProgressContainer>
          <ProgressFill $percentage={progressPercentage} />
        </ProgressContainer>

        <Title>{question.text}</Title>
        <Subtitle>
          {question.minValue} sendo {question.minLabel.toLowerCase()} e {question.maxValue} {question.maxLabel.toLowerCase()}
        </Subtitle>

        <SliderWrapper>
          <StyledSlider
            type="range"
            min={question.minValue}
            max={question.maxValue}
            value={answers[question.id] || 5}
            onChange={(e) => setAnswers({ ...answers, [question.id]: parseInt(e.target.value) })}
          />
          <ScaleMarks>
            {scaleNumbers}
          </ScaleMarks>
        </SliderWrapper>

        <Actions $isQuestion>
          <Button onClick={handleNext} disabled={loading}>
            {loading ? 'SALVANDO...' : 'SEGUIR ➔'}
          </Button>
          <Button onClick={handleBack} variant="link" disabled={loading}>
            Voltar
          </Button>
        </Actions>
      </Card>
    </Main>
  );
}