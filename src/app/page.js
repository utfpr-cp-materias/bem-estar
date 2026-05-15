'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

import { HeaderTitle } from '@/components/HeaderTitle';
import { Input } from '@/components/Input';
import { Button } from '@/components/Button';
import { useAuth } from '@/contexts/AuthContext';

import styled from 'styled-components';

import Link from 'next/link';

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

const Form = styled.form`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Actions = styled.div`
  width: 100%;
  margin-top: 16px;

  display: flex;
  flex-direction: column;
  
  text-align: center;
`;

export default function Login() {
  const { api, login } = useAuth();

  const router = useRouter();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/auth/login', formData);

      if (response.status === 200) {
        login(response.data.data.token);
        toast.success('Login efetuado com sucesso!');
        router.push('/questionnaire');
      }
    } catch (error) {
      toast.error(`Erro: ${error.response?.data?.message || 'Email ou senha inválidos.'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Main>
      <Card>
        <HeaderTitle
          title="Bem-Vindo"
          subtitle="você chegou. tá tudo bem agora."
        />

        <Form onSubmit={handleSubmit}>
          <Input
            label="Digite seu email"
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <Input
            label="Digite sua senha"
            id="password"
            type="password"
            required
            value={formData.password}
            onChange={handleChange}
          />

          <Actions>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'ENTRANDO...' : 'ENTRAR'}
            </Button>

            <Button as={Link} href="/register" variant="link">
              Não tem uma conta? Cadastre-se aqui
            </Button>
          </Actions>
        </Form>
      </Card>
    </Main>
  );
}