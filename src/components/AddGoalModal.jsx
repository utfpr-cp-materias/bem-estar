'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'react-toastify';

import { Button } from '@/components/Button'; 

import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;

  background-color: rgba(0, 0, 0, 0.4);

  display: flex;
  align-items: center;
  justify-content: center;

  z-index: 1000;
`;

const ModalContainer = styled.div`
  width: 100%;
  max-width: 500px;

  background-color: #FFF;
  border-radius: 16px;
  padding: 24px;

  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  position: relative;
`;

const Header = styled.div`
  margin-bottom: 24px;

  display: flex;
  justify-content: space-between;
  align-items: center;
  `;

const Title = styled.h2`
  margin: 0;

  font-size: 16px;
  font-weight: 500;
  color: #6E7BFF;
`;

const CheckboxWrapper = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;

  font-size: 14px;
  color: #6E7BFF;

  cursor: pointer;
`;

const StyledCheckbox = styled.input`
  width: 20px;
  height: 20px;

  accent-color: #6E7BFF;
  border: 1px solid #6E7BFF;
  border-radius: 4px;

  cursor: pointer;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Label = styled.label`
  font-size: 14px;
  color: #6E7BFF;
`;

const Input = styled.input`
  padding: 12px;
  
  background-color: #E0E8FF;
  border: 1px solid #6E7BFF;
  border-radius: 8px;

  font-size: 14px;
  color: #333;
  
  outline: none;
  
  &:focus {
    outline: 1px solid #6E7BFF;
  }
`;

const TextArea = styled.textarea`
  min-height: 100px;
  padding: 12px;

  background-color: #E0E8FF;
  border: 1px solid #6E7BFF;
  border-radius: 8px;

  font-size: 14px;
  font-family: inherit;
  color: #333;
  
  outline: none;
  resize: none;

  &:focus {
    outline: 1px solid #6E7BFF;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;

  & > button {
    width: auto;
    padding: 8px 32px;
  }
`;

export function AddGoalModal({ isOpen, onClose, onSuccess }) {
  const { api } = useAuth();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    isRecurring: true,
  });

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        title: formData.title,
        description: formData.description,
        category: 'OTHER',
        frequency: formData.isRecurring ? 'DAILY' : 'MONTHLY',
      };

      const response = await api.post('/goals', payload);

      if (response.status === 201 || response.data.success) {
        toast.success('Meta criada com sucesso!');
        setFormData({ title: '', description: '', isRecurring: true });
        onSuccess(); 
        onClose(); 
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Erro ao criar a meta.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Overlay onClick={onClose}>
      <ModalContainer onClick={(e) => e.stopPropagation()}>
        <Header>
          <Title>Adicionar Nova Meta</Title>
          <CheckboxWrapper>
            Meta Recorrente
            <StyledCheckbox 
              type="checkbox" 
              checked={formData.isRecurring}
              onChange={(e) => setFormData({ ...formData, isRecurring: e.target.checked })}
            />
          </CheckboxWrapper>
        </Header>

        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Título</Label>
            <Input 
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </FormGroup>

          <FormGroup>
            <Label>Descrição</Label>
            <TextArea 
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </FormGroup>

          <Actions>
            <Button type="button" variant="link" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Salvando...' : 'Salvar'}
            </Button>
          </Actions>
        </Form>
      </ModalContainer>
    </Overlay>
  );
}