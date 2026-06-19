'use client';

import { useState, useEffect } from 'react';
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

const UserInfoCard = styled.div`
  border-bottom: 1px solid #E0E8FF;
  padding-bottom: 24px;
`;

const UserName = styled.h2`
  color: #6E7BFF;
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 8px 0;
`;

const UserEmail = styled.p`
  color: #666;
  font-size: 16px;
  margin: 0;
`;

const ActionButtonsRow = styled.div`
  margin-top: 24px;

  display: flex;
  gap: 16px;
`;

const PasswordForm = styled.form`
  padding: 24px 0;

  display: flex;
  flex-direction: column;
  gap: 16px;

  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  color: #666;
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #6E7BFF;
  border-radius: 8px;

  font-size: 16px;
  color: #333;
  
  outline: none;

  &:focus {
    box-shadow: 0 0 0 2px rgba(110, 123, 255, 0.3);
  }
`;

const SaveButtonWrapper = styled.div`
  align-self: flex-end;
  margin-top: 8px;
`;

const ModalOverlay = styled.div`
  background-color: rgba(0, 0, 0, 0.4);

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

const ModalContainer = styled.div`
  max-width: 400px;
  width: 90%;
  padding: 32px;
  background-color: #F4F6FB;
  border-radius: 24px;

  text-align: center;
  
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
`;

const ModalTitle = styled.h3`
  margin: 0;

  font-size: 20px;
  font-weight: 500;
  color: #6E7BFF;
`;

const ModalText = styled.p`
  margin: 0 0 16px 0;

  font-size: 14px;
  line-height: 1.5;
  color: #666;
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  
  & > button {
    flex: 1;
  }
`;

export default function Profile() {
  const { api, logout } = useAuth();

  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);


  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [savingPassword, setSavingPassword] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await api.get('/users/profile');
        if (response.data.success) {
          setUser(response.data.data);
        }
      } catch (error) {
        toast.error('Erro ao carregar dados do perfil.');
      } finally {
        setLoadingUser(false);
      }
    }
    fetchProfile();
  }, [api]);

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.warning('A nova senha e a confirmação não coincidem.');
      return;
    }

    if (passwords.newPassword.length < 6) {
      toast.warning('A nova senha deve ter no mínimo 6 caracteres.');
      return;
    }

    setSavingPassword(true);
    try {
      await api.put('/auth/change-password', {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword
      });

      toast.success('Senha alterada com sucesso!');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setShowPrivacy(false);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Erro ao alterar a senha.');
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = () => {
    setIsLogoutModalOpen(false);
    logout();
  };

  return (
    <PageContainer>
      <Sidebar />

      <MainContent>
        <Header>
          <Title>Sua Conta</Title>
        </Header>

        <Content>
          {loadingUser ? (
            <p>Carregando seus dados...</p>
          ) : (
            <>
              <UserInfoCard>
                <UserName>{user?.name || 'Usuário'}</UserName>
                <UserEmail>{user?.email || 'email@naoencontrado.com'}</UserEmail>
              </UserInfoCard>

              <ActionButtonsRow>
                <Button onClick={() => setIsLogoutModalOpen(true)} style={{ flex: 1 }}>
                  Sair
                </Button>

                <Button
                  variant="primary"
                  onClick={() => setShowPrivacy(!showPrivacy)}
                  style={{ flex: 1 }}
                >
                  Privacidade
                </Button>
              </ActionButtonsRow>

              {showPrivacy && (
                <PasswordForm onSubmit={handlePasswordChange}>
                  <FormGroup>
                    <Label>Senha atual</Label>
                    <Input
                      type="password"
                      required
                      value={passwords.currentPassword}
                      onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Trocar senha, digite uma nova senha</Label>
                    <Input
                      type="password"
                      required
                      value={passwords.newPassword}
                      onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Confirme sua nova senha</Label>
                    <Input
                      type="password"
                      required
                      value={passwords.confirmPassword}
                      onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                    />
                  </FormGroup>

                  <SaveButtonWrapper>
                    <Button type="submit" disabled={savingPassword} style={{ padding: '12px 48px' }}>
                      {savingPassword ? 'Salvando...' : 'Salvar'}
                    </Button>
                  </SaveButtonWrapper>
                </PasswordForm>
              )}
            </>
          )}
        </Content>
      </MainContent>

      {isLogoutModalOpen && (
        <ModalOverlay onClick={() => setIsLogoutModalOpen(false)}>
          <ModalContainer onClick={(e) => e.stopPropagation()}>
            <ModalTitle>Tem certeza que deseja sair?</ModalTitle>
            <ModalText>
              Ao sair você desvincula sua conta deste aplicativo, suas atividades serão paralisadas e os dados congelados.
            </ModalText>

            <ModalActions>
              <Button type="button" variant="outline" onClick={() => setIsLogoutModalOpen(false)}>
                Cancelar
              </Button>
              <Button type="button" onClick={handleLogout}>
                Sair
              </Button>
            </ModalActions>
          </ModalContainer>
        </ModalOverlay>
      )}

    </PageContainer>
  );
}