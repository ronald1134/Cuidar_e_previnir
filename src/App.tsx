import { Toaster } from './components/UI/toaster';
import { TooltipProvider } from './components/UI/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { StatsBox } from './components/StatsBox';
import { Home } from './pages/Home';
import { Quiz } from './pages/Quiz';
// import NotFound from './pages/NotFound';
import { GlobalStyle } from './styles/global';
import { colors, spacing, borderRadius, shadows, fontWeights } from './styles/default';

const queryClient = new QueryClient();

const AppContainer = styled.div`
  min-height: 100vh;
  background: ${colors.primary[50]};
  display: flex;
  flex-direction: column;
  position: relative;
`;

const NavigationContainer = styled.nav`
  background: ${colors.primary[50]};
  padding: ${spacing[4]};
  display: flex;
  justify-content: center;
  gap: ${spacing[8]};
  border-bottom: 2px solid ${colors.primary[200]};
`;

const NavLink = styled(Link) <{ isActive: boolean }>`
  padding: ${spacing[3]} ${spacing[6]};
  border-radius: ${borderRadius.xl};
  font-weight: ${fontWeights.bold};
  transition: all 0.2s ease-in-out;
  background: ${props => props.isActive ? colors.red[600] : 'transparent'};
  color: ${props => props.isActive ? colors.white : colors.red[600]};
  box-shadow: ${props => props.isActive ? shadows.lg : 'none'};
  text-decoration: none;

  &:hover {
    background: ${props => props.isActive ? colors.red[600] : colors.red[100]};
    transform: translateY(-1px);
  }
`;

const ContentContainer = styled.div`
  flex: 1;
`;

const Navigation = () => {
  const location = useLocation();

  return (
    <NavigationContainer>
      <NavLink to="/" isActive={location.pathname === '/'}>
        🏠 Início
      </NavLink>
      <NavLink to="/quiz" isActive={location.pathname === '/quiz'}>
        🧠 Quiz
      </NavLink>
    </NavigationContainer>
  );
};

const AppContent = () => (
  <AppContainer>
    <GlobalStyle />
    <Header />
    <Navigation />
    <StatsBox />
    <ContentContainer>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </ContentContainer>
    <Footer />
  </AppContainer>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;