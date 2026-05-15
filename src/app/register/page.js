'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';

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

export default function Register() {
  const { api } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('As senhas não coincidem!');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      if (response.status === 200 || response.status === 201) {
        setIsSuccess(true);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Falha ao conectar com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <Main>
        <Card>
          <HeaderTitle
            title="Obrigado!"
            subtitle="Agora volte para realizar o Login"
          />
          <Actions>
            <Button as={Link} href="/" variant="primary">
              VOLTAR PARA LOGIN
            </Button>
            <Button as={Link} href="/register" variant="link">
              Voltar
            </Button>
          </Actions>
        </Card>
      </Main>
    );
  }

  return (
    <Main>
      <Card>
        <HeaderTitle
          title="Cadastro"
          subtitle="Preencha com as informações pedidas"
        />

        <Form onSubmit={handleSubmit}>
          <Input
            label="Digite seu email" id="email" type="email" required
            value={formData.email} onChange={handleChange}
          />
          <Input
            label="Digite seu nome" id="name" type="text" required
            value={formData.name} onChange={handleChange}
          />
          <Input
            label="Digite sua senha" id="password" type="password" required
            value={formData.password} onChange={handleChange}
          />
          <Input
            label="Confirme sua senha" id="confirmPassword" type="password" required
            value={formData.confirmPassword} onChange={handleChange}
          />

          <Actions>
            <Button type="submit" variant="primary" disabled={loading}>
              {loading ? 'ENVIANDO...' : 'ENVIAR'}
            </Button>

            <Button as={Link} href="/" variant="link">
              Voltar
            </Button>
          </Actions>
        </Form>
      </Card>
    </Main>
  );
}