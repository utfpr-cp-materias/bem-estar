'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'react-toastify';

import { Sidebar } from '@/components/Sidebar';
import { AddGoalModal } from '@/components/AddGoalModal';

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

const GoalList = styled.div`
  margin-bottom: 40px;

  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const GoalItem = styled.div`
  padding: 16px 24px;
  border-radius: 12px;
  background-color: ${(props) => (props.$completed ? '#6E7BFF' : '#F4F6FB')};
  color: ${(props) => (props.$completed ? '#FFF' : '#333')};

  display: flex;
  justify-content: space-between;
  align-items: center;
  
  transition: all 0.2s ease;
`;

const GoalInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

const GoalTitle = styled.span`
  margin-bottom: 4px;

  font-size: 18px;
  font-weight: 500;
  color: ${(props) => (props.$completed ? '#FFF' : '#6E7BFF')};
`;

const GoalDescription = styled.span`
  font-size: 14px;
  opacity: 0.8;
`;

const ActionArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
`;

const CheckButton = styled.button`
  width: 32px;
  height: 32px;
  background-color: ${(props) => (props.$completed ? '#FFF' : 'transparent')};

  border-radius: 50%;
  border: 2px solid ${(props) => (props.$completed ? '#FFF' : '#A8C7FF')};
  color: ${(props) => (props.$completed ? '#6E7BFF' : 'transparent')};
  
  display: flex;
  align-items: center;
  justify-content: center;
  
  transition: all 0.2s;
  cursor: pointer;

  &:hover {
    background-color: ${(props) => (props.$completed ? '#FFF' : '#E0E8FF')};
  }

  &::after {
    content: '✓';
    font-size: 16px;
    font-weight: bold;
    display: ${(props) => (props.$completed ? 'block' : 'none')};
  }
`;

const ActionLabel = styled.span`
  font-size: 10px;
  color: ${(props) => (props.$completed ? '#FFF' : '#A8C7FF')};
  text-transform: uppercase;
`;

const Encouragement = styled.div`
  font-size: 18px;
  text-align: center;
  color: #A8C7FF;
  
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;

  & svg {
    width: 32px;
    height: 32px;
  }
`;

const AddButton = styled.button`
  width: 56px;
  height: 56px;

  border-radius: 50%;
  background-color: #6E7BFF;
  color: #FFF;
  
  border: none;

  position: fixed;
  bottom: 40px;
  right: 40px;

  font-size: 48px;
  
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

export default function Goals() {
  const { api } = useAuth();

  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchTodayGoals = async () => {
    try {
      setLoading(true);
      const response = await api.get('/goals/today');

      if (response.data.success) {
        setGoals(response.data.data);
      }
    } catch (error) {
      toast.error('Erro ao buscar as metas de hoje.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTodayGoals();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleToggleProgress = async (goalId, isCurrentlyCompleted) => {
    try {
      if (isCurrentlyCompleted) {
        toast.info('Meta já concluída!');
        return;
      }

      const response = await api.post(`/goals/${goalId}/progress`, {
        completed: true,
      });

      if (response.data.success) {
        toast.success('Meta marcada como concluída!');
        fetchTodayGoals();
      }
    } catch (error) {
      toast.error('Erro ao atualizar o progresso.');
    }
  };

  return (
    <PageContainer>
      <Sidebar />

      <MainContent>
        <Header>
          <Title>Metas de Hoje</Title>
        </Header>

        <Content>
          {loading ? (
            <p>Carregando suas metas...</p>
          ) : (
            <GoalList>
              {goals.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#666' }}>
                  Nenhuma meta para hoje. Que tal criar uma?
                </p>
              ) : (
                goals.map((goal) => {
                  const isCompleted = goal.isCompletedToday;

                  return (
                    <GoalItem key={goal.id} $completed={isCompleted}>
                      <GoalInfo>
                        <GoalTitle $completed={isCompleted}>{goal.title}</GoalTitle>
                        {goal?.description && <GoalDescription>{goal.description}</GoalDescription>}
                      </GoalInfo>

                      <ActionArea>
                        <CheckButton
                          $completed={isCompleted}
                          onClick={() => handleToggleProgress(goal.id, isCompleted)}
                        />
                        <ActionLabel $completed={isCompleted}>
                          {isCompleted ? 'Concluído' : 'A Fazer'}
                        </ActionLabel>
                      </ActionArea>
                    </GoalItem>
                  );
                })
              )}
            </GoalList>
          )}

          <Encouragement>
            <span>Um passo já conta.</span>
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.9419 3.82307C11.3404 6.85849 7.99287 9.14842 5.99997 10C4.00707 9.14842 0.659536 6.85849 0.0580829 3.82307C-0.153781 2.75386 0.22317 1.57673 1.03825 0.818227C1.85879 0.0547286 3.14854 -0.207135 4.22206 0.171933C5.02587 0.455687 5.67827 1.08807 5.99997 1.84584C6.32168 1.08807 6.97408 0.455694 7.77788 0.171933C8.8514 -0.207135 10.1411 0.0547286 10.9617 0.818227C11.7768 1.57673 12.1538 2.75386 11.9419 3.82307Z" fill="#A8C7FF" />
              <path d="M2.59129 1.53448C2.20428 1.60001 1.82038 1.79735 1.525 2.06117C1.10899 2.42962 0.831601 2.9436 0.771605 3.49311C0.767351 3.53032 0.73294 3.55709 0.694977 3.55269C0.662299 3.54892 0.637679 3.52331 0.634441 3.49253C0.620434 3.35966 0.615848 3.22441 0.623672 3.08775C0.65424 2.56286 0.862253 2.05188 1.18687 1.6335C1.39109 1.37112 1.63955 1.14285 1.9257 0.963699C2.05881 0.88007 2.20133 0.806225 2.35038 0.744722C2.56545 0.654775 2.81423 0.752648 2.90605 0.963329C3.01472 1.20396 2.85543 1.49105 2.59129 1.53448Z" fill="#A8C7FF" />
              <path d="M0.799867 3.83233C0.802968 3.86918 0.808349 3.90583 0.815789 3.94207C0.823177 3.9784 0.800564 4.01367 0.764915 4.02353C0.762758 4.02413 0.760576 4.02465 0.758361 4.02505C0.718294 4.03238 0.68015 4.00566 0.674052 3.96625C0.667895 3.92716 0.664332 3.88558 0.663348 3.83967C0.662638 3.80879 0.683329 3.78171 0.713128 3.77347C0.715356 3.77285 0.717623 3.77237 0.71991 3.77196C0.759449 3.76514 0.796531 3.79311 0.799867 3.83233Z" fill="#A8C7FF" />
            </svg>
          </Encouragement>

          <AddButton onClick={() => setIsModalOpen(true)}>+</AddButton>

          <AddGoalModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSuccess={fetchTodayGoals}
          />
        </Content>
      </MainContent>
    </PageContainer>
  );
}