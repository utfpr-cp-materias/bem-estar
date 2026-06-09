'use client';

import React from 'react';
import styled from 'styled-components';
import { Button } from '@/components/Button';

const Main = styled.main`
  background-color: #ffffff;
  min-height: 100vh;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 24px;
`;

const Card = styled.div`
  width: 100%;
  max-width: 400px;

  padding: 40px 32px;

  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const ContentWrapper = styled.div`
  width: 100%;
  
  flex-grow: 1;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  
  text-align: center;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 400;

  color: #000;
`;

const GlowContainer = styled.div`
  width: 100%;
  padding: 24px;
  
  position: relative;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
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

const InsightContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 24px;
`;

const InsightText = styled.p`
  margin: 0;
  
  font-size: 16px;
  line-height: 1.4;

  color: #000;
  
  z-index: 1;
`;

const Subtitle = styled.h2`
  margin-bottom: 24px;

  font-size: 24px;
  font-weight: 400;

  color: #6E7BFF;
`;

const Actions = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
`;

export function ReportFeedback({ report, onNavigateToSpace, onGoBack }) {
  const { insights, recommendations } = report || {};

  return (
    <Main>
      <Card>
        <ContentWrapper>
          <Title>Pelo que você me contou...</Title>

          <GlowContainer>
            <GlowCircle />
            <InsightContainer>
              <InsightText>
                {insights?.summary || "Analisando suas respostas..."}
              </InsightText>
              {recommendations?.items?.map((item, index) => (
                <InsightText key={index}>
                  {item}
                </InsightText>
              ))}
            </InsightContainer>
          </GlowContainer>

          <Subtitle>Preparei isso pra você...</Subtitle>

          <Actions>
            <Button onClick={onNavigateToSpace} style={{ maxWidth: '280px' }}>
              VER MEU ESPAÇO ➔
            </Button>
            <Button onClick={onGoBack} variant="link">
              Voltar
            </Button>
          </Actions>
        </ContentWrapper>
      </Card>
    </Main>
  );
}