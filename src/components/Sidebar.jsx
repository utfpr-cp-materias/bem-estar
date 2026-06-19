'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import styled from 'styled-components';

const SidebarContainer = styled.aside`
  width: 200px;
  height: 100vh;

  background-color: #6E7BFF;
  
  display: flex;
  flex-direction: column;

  position: sticky;
  top: 0;
  left: 0;

  border-radius: 0 16px 16px 0;

  z-index: 10;
`;

const LogoWrapper = styled.div`
  padding: 16px;

  & svg {
    width: 32px;
    height: 32px;
  }
`;

const NavList = styled.ul`
  padding: 0;
  margin: 0;
  list-style: none;

  display: flex;
  flex-direction: column;
`;

const NavItem = styled.li`
  width: 100%;

  position: relative;
`;

const NavLink = styled(Link)`
  display: block;
  
  padding: 16px;

  color: #fff;
  
  font-size: 16px;
  text-decoration: none;
  text-align: center;
  
  transition: background-color 0.2s;

  ${({ $active }) => $active && `
    background-color: #FFF;
    color: #6E7BFF;
    font-weight: 500;
  `}

  &:hover {
    background-color: ${({ $active }) => ($active ? '#f0f0f0' : 'rgba(255, 255, 255, 0.1)')};
  }

  &::after {
    content: '';
    display: block;
    height: 1px;
    width: calc(100% - 32px);
    background: #fff;

    position: absolute;
    top: 100%;
  }
`;

const HelpIcon = styled.div`
  flex: 1;

  padding: 24px;

  display: flex;
  justify-content: center;
  align-items: end;
  
  font-size: 24px;
  
  color: #fff;
  cursor: pointer;

  a {
    width: 32px;
    height: 32px;

    background: none;
    color: #fff;
    text-decoration: none;

    border: 2px solid white;
    border-radius: 50%;

    display: flex;
    align-items: center;
    justify-content: center;

    font-size: 18px;
    transition: background-color 0.2s;

    &:hover {
      background-color: rgba(255, 255, 255, 0.2);
    }
  }
`;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <SidebarContainer>
      <LogoWrapper>
        <svg width="12" height="10" viewBox="0 0 12 10" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.9419 3.82307C11.3404 6.85849 7.99287 9.14842 5.99997 10C4.00707 9.14842 0.659536 6.85849 0.0580829 3.82307C-0.153781 2.75386 0.22317 1.57673 1.03825 0.818227C1.85879 0.0547286 3.14854 -0.207135 4.22206 0.171933C5.02587 0.455687 5.67827 1.08807 5.99997 1.84584C6.32168 1.08807 6.97408 0.455694 7.77788 0.171933C8.8514 -0.207135 10.1411 0.0547286 10.9617 0.818227C11.7768 1.57673 12.1538 2.75386 11.9419 3.82307Z" fill="white"/>
          <path d="M2.59129 1.53448C2.20428 1.60001 1.82038 1.79735 1.525 2.06117C1.10899 2.42962 0.831601 2.9436 0.771605 3.49311C0.767351 3.53032 0.73294 3.55709 0.694977 3.55269C0.662299 3.54892 0.637679 3.52331 0.634441 3.49253C0.620434 3.35966 0.615848 3.22441 0.623672 3.08775C0.65424 2.56286 0.862253 2.05188 1.18687 1.6335C1.39109 1.37112 1.63955 1.14285 1.9257 0.963699C2.05881 0.88007 2.20133 0.806225 2.35038 0.744722C2.56545 0.654775 2.81423 0.752648 2.90605 0.963329C3.01472 1.20396 2.85543 1.49105 2.59129 1.53448Z" fill="white"/>
          <path d="M0.799867 3.83233C0.802968 3.86918 0.808349 3.90583 0.815789 3.94207C0.823177 3.9784 0.800564 4.01367 0.764915 4.02353C0.762758 4.02413 0.760576 4.02465 0.758361 4.02505C0.718294 4.03238 0.68015 4.00566 0.674052 3.96625C0.667895 3.92716 0.664332 3.88558 0.663348 3.83967C0.662638 3.80879 0.683329 3.78171 0.713128 3.77347C0.715356 3.77285 0.717623 3.77237 0.71991 3.77196C0.759449 3.76514 0.796531 3.79311 0.799867 3.83233Z" fill="white"/>
        </svg>
      </LogoWrapper>
      
      <nav>
        <NavList>
          <NavItem>
            <NavLink href="/home" $active={pathname.startsWith('/home')}>Início</NavLink>
          </NavItem>
          
          <NavItem>
            <NavLink href="/exercises" $active={pathname.startsWith('/exercises')}>Exercícios</NavLink>
          </NavItem>
          
          <NavItem>
            <NavLink href="/specialists" $active={pathname.startsWith('/specialists')}>Especialistas</NavLink>
          </NavItem>
          
          <NavItem>
            <NavLink href="/emotions" $active={pathname.startsWith('/emotions')}>Diário</NavLink>
          </NavItem>
          
          <NavItem>
            <NavLink href="/goals" $active={pathname.startsWith('/goals')}>Meta</NavLink>
          </NavItem>

          <NavItem>
            <NavLink href="/reports" $active={pathname.startsWith('/reports')}>Relatório</NavLink>
          </NavItem>

          <NavItem>
            <NavLink href="/profile" $active={pathname.startsWith('/profile')}>Perfil</NavLink>
          </NavItem>
        </NavList>
      </nav>

      <HelpIcon>
        <Link href="/support">?</Link>
      </HelpIcon>
    </SidebarContainer>
  );
}