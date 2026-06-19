'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'react-toastify';
import Image from 'next/image';

import { Sidebar } from '@/components/Sidebar';

import sadIcon from '../emotions/assets/sad.svg';
import sickIcon from '../emotions/assets/sick.svg';
import neutralIcon from '../emotions/assets/neutral.svg';
import smileIcon from '../emotions/assets/smile.svg';
import happyIcon from '../emotions/assets/happy.svg';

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

const SectionDivider = styled.hr`
  width: 100%;
  margin: 0;
  border: none;
  border-top: 1px solid #E0E8FF;
`;

const ReportSection = styled.div`
  padding: 24px 16px;

  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 16px;

  & p {
    padding: 0;
    margin: 0;
  }
`;

const SectionTitle = styled.h2`
  margin: 0;

  font-size: 24px;
  font-weight: 500;
  color: #6E7BFF;
`;

const Subtitle = styled.p`
  margin: 0;

  font-size: 16px;
  color: #666;
`;

const MoodDisplay = styled.div`
  margin: 16px 0;

  display: flex;
  justify-content: center;
  align-items: center;
`;

const SummaryText = styled.div`
  max-width: 600px;
  margin-bottom: 8px;

  font-size: 16px;
  font-style: italic;
  text-align: center;
  color: #666;
`;

const StatsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  font-size: 16px;
  color: #666;
`;

const ConclusionText = styled.div`
  max-width: 600px;
  margin: 0;

  font-size: 16px;
  line-height: 1.5;
  text-align: center;
  color: #666;
  
  ul {
    text-align: left;
    margin-top: 16px;
    padding-left: 20px;
  }
  
  li {
    margin-bottom: 8px;
  }
`;

const getMoodIcon = (score) => {
  if (!score) return neutralIcon;
  if (score <= 2) return sadIcon;
  if (score <= 4) return sickIcon;
  if (score <= 6) return neutralIcon;
  if (score <= 8) return smileIcon;
  return happyIcon;
};

const calculateProposedGoals = (completed, rate) => {
  if (rate === 0 || !rate || !completed) return 0;
  return Math.round((completed / rate) * 100);
};

export default function Reports() {
  const { api } = useAuth();

  const [weeklyReport, setWeeklyReport] = useState(null);
  const [monthlyReport, setMonthlyReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReports() {
      try {
        setLoading(true);

        const [weeklyResponse, monthlyResponse] = await Promise.all([
          api.get('/reports/latest?type=WEEKLY'),
          api.get('/reports/latest?type=MONTHLY')
        ]);

        if (weeklyResponse.data.success) {
          const report = Array.isArray(weeklyResponse.data.data)
            ? weeklyResponse.data.data[0]
            : weeklyResponse.data.data;
          setWeeklyReport(report);
        }

        if (monthlyResponse.data.success) {
          const report = Array.isArray(monthlyResponse.data.data)
            ? monthlyResponse.data.data[0]
            : monthlyResponse.data.data;
          setMonthlyReport(report);
        }

      } catch (error) {
        toast.error('Erro ao buscar os relatórios.');
      } finally {
        setLoading(false);
      }
    }

    fetchReports();
  }, [api]);

  if (loading) {
    return (
      <PageContainer>
        <Sidebar />
        <MainContent>
          <Header>
            <Title>Relatórios</Title>
          </Header>

          <Content>
            <p>Buscando seus relatórios...</p>
          </Content>
        </MainContent>
      </PageContainer>
    );
  }

  const weeklyCompleted = weeklyReport?.insights?.goalsCompleted || 0;
  const weeklyProposed = calculateProposedGoals(weeklyCompleted, weeklyReport?.insights?.goalsCompletionRate);

  const monthlyCompleted = monthlyReport?.insights?.goalsCompleted || 0;
  const monthlyProposed = calculateProposedGoals(monthlyCompleted, monthlyReport?.insights?.goalsCompletionRate);

  const activeRecommendations = monthlyReport?.recommendations?.items || weeklyReport?.recommendations?.items || [];

  return (
    <PageContainer>
      <Sidebar />

      <MainContent>
        <Header>
          <Title>Relatórios</Title>
        </Header>

        <Content>
          <ReportSection>
            <SectionTitle>Relatório da Semana</SectionTitle>

            {weeklyReport ? (
              <>
                <Subtitle>Seu humor da semana foi:</Subtitle>

                <MoodDisplay>
                  <Image
                    src={getMoodIcon(weeklyReport.overallScore)}
                    alt="Humor Semanal"
                    width={80}
                    height={80}
                  />
                </MoodDisplay>

                {weeklyReport.insights?.summary && (
                  <SummaryText>"{weeklyReport.insights.summary}"</SummaryText>
                )}

                <StatsList>
                  <span>Metas propostas: {weeklyProposed}</span>
                  <span>Metas concluídas: {weeklyCompleted}</span>
                </StatsList>
              </>
            ) : (
              <p style={{ color: '#999' }}>Ainda não há dados suficientes nesta semana.</p>
            )}
          </ReportSection>

          <SectionDivider />

          <ReportSection>
            <SectionTitle>Relatório Mensal</SectionTitle>

            {monthlyReport ? (
              <>
                <Subtitle>Seu humor predominante desse mês foi:</Subtitle>

                <MoodDisplay>
                  <Image
                    src={getMoodIcon(monthlyReport.overallScore)}
                    alt="Humor Mensal"
                    width={80}
                    height={80}
                  />
                </MoodDisplay>

                {monthlyReport.insights?.summary && (
                  <SummaryText>"{monthlyReport.insights.summary}"</SummaryText>
                )}

                <StatsList>
                  <span>Metas propostas: {monthlyProposed}</span>
                  <span>Metas concluídas: {monthlyCompleted}</span>
                </StatsList>
              </>
            ) : (
              <p style={{ color: '#999' }}>Ainda não há dados suficientes neste mês.</p>
            )}
          </ReportSection>

          <SectionDivider />

          <ReportSection>
            <SectionTitle>Conclusão & Recomendações</SectionTitle>

            <ConclusionText>
              {activeRecommendations.length > 0 ? (
                <>
                  <p>Com base nos seus registros recentes, sugerimos:</p>
                  <ul>
                    {activeRecommendations.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p>Continue registrando seu diário e suas metas para gerarmos recomendações personalizadas!</p>
              )}
            </ConclusionText>
          </ReportSection>

        </Content>
      </MainContent>
    </PageContainer>
  );
}