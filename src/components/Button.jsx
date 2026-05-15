'use client';
import styled from 'styled-components';

const StyledButton = styled.button`
  width: 100%;
  padding: 12px;
  
  border: none;
  border-radius: 24px;
  
  font-weight: 400;
  transition: opacity 0.2s ease;

  cursor: pointer;

  background-color: ${(props) => (props.$variant === 'link' ? 'transparent' : '#6E7BFF')};
  color: ${(props) => (props.$variant === 'link' ? '#6E7BFF' : '#ffffff')};
  text-decoration: ${(props) => (props.$variant === 'link' ? 'underline' : 'none')};
  font-size: ${(props) => (props.$variant === 'link' ? '14px' : '18px')};

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    opacity: 0.9;
  }
`;

export function Button({ children, variant = 'primary', ...props }) {
  return (
    <StyledButton $variant={variant} {...props}>
      {children}
    </StyledButton>
  );
}