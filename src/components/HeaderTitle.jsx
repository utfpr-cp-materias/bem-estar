'use client';
import styled from 'styled-components';

const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  text-align: center;
`;

const IconWrapper = styled.div`
  width: 160px;
  height: 160px;

  background: radial-gradient(circle, rgba(230,210,255,1) 0%, rgba(255,255,255,0) 70%);
  
  display: flex;
  justify-content: center;
  align-items: center;
  
  margin-bottom: -50px; 
  margin-top: -50px; 
`;

const Icon = styled.div`
  display: flex;

  & svg {
    width: 40px;
    height: auto;
  }
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 400;
  color: #000;
  
  margin: 0 0 8px 0;
`;

const Subtitle = styled.p`
  font-size: 14px;
  color: #6E7BFF;

  margin: 0;
`;

export function HeaderTitle({ title, subtitle }) {
  return (
    <HeaderContainer>
      <IconWrapper>
        <Icon>
          <svg width="23" height="21" viewBox="0 0 23 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.8887 7.77414C21.7358 13.9466 15.3197 18.6031 11.4999 20.3348C7.68022 18.6031 1.26411 13.9466 0.111326 7.77414C-0.294746 5.59992 0.427742 3.20626 1.98997 1.66385C3.56269 0.111289 6.03471 -0.421206 8.09229 0.349623C9.63291 0.926631 10.8833 2.21256 11.4999 3.75347C12.1165 2.21258 13.367 0.926644 14.9076 0.349623C16.9652 -0.421206 19.4372 0.111289 21.0099 1.66385C22.5721 3.20626 23.2948 5.59992 22.8887 7.77414Z" fill="#6E7BFF"/>
            <path d="M4.96655 3.12036C4.22478 3.2536 3.48898 3.6549 2.92283 4.19136C2.12548 4.9406 1.59381 5.98576 1.47882 7.1032C1.47067 7.17886 1.40471 7.2333 1.33195 7.22434C1.26932 7.21667 1.22213 7.16459 1.21593 7.102C1.18908 6.83181 1.18029 6.55679 1.19529 6.27889C1.25387 5.21155 1.65257 4.17247 2.27475 3.3217C2.66617 2.78817 3.14238 2.32399 3.69083 1.95968C3.94596 1.78963 4.21913 1.63946 4.50481 1.5144C4.91702 1.33149 5.39386 1.53052 5.56985 1.95893C5.77813 2.44825 5.47281 3.03205 4.96655 3.12036Z" fill="white"/>
            <path d="M1.5332 7.79293C1.53915 7.86786 1.54946 7.94241 1.56372 8.01609C1.57788 8.08996 1.53454 8.16169 1.46621 8.18174C1.46208 8.18296 1.45789 8.18402 1.45365 8.18483C1.37686 8.19972 1.30374 8.1454 1.29206 8.06526C1.28026 7.98576 1.27343 7.90121 1.27154 7.80787C1.27018 7.74507 1.30984 7.69001 1.36695 7.67324C1.37122 7.67198 1.37557 7.67101 1.37995 7.67018C1.45573 7.65632 1.52681 7.71318 1.5332 7.79293Z" fill="white"/>
          </svg>
        </Icon>
      </IconWrapper>

      <Title>{title}</Title>
      <Subtitle>{subtitle}</Subtitle>
      
    </HeaderContainer>
  );
}