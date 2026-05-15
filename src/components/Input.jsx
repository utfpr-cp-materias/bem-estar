'use client';
import styled from 'styled-components';

const Container = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Label = styled.label`
  font-size: 12px;
  color: #000;
`;

const StyledInput = styled.input`
  background-color: #A8C7FF;
  padding: 12px 16px;
  
  border: none;
  outline: none;
  
  border-radius: 8px;
  
  font-size: 14px;
  color: #000;

  &:focus {
    box-shadow: 0 0 0 2px #6b8aff;
  }
`;

export function Input({ label, id, ...props }) {
  return (
    <Container>
      <Label htmlFor={id}>{label}</Label>
      <StyledInput id={id} {...props} />
    </Container>
  );
}