import { createGlobalStyle } from 'styled-components';
import { colors, fontSizes, fontWeights } from './default';

export const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: ${colors.primary[50]};
    color: ${colors.gray[800]};
    font-size: ${fontSizes.base};
    font-weight: ${fontWeights.normal};
    line-height: 1.6;
  }

  h1, h2, h3, h4, h5, h6 {
    color: ${colors.red[600]};
    font-weight: ${fontWeights.bold};
    line-height: 1.2;
  }

  h1 {
    font-size: ${fontSizes['4xl']};
  }

  h2 {
    font-size: ${fontSizes['3xl']};
  }

  h3 {
    font-size: ${fontSizes['2xl']};
  }

  h4 {
    font-size: ${fontSizes.xl};
  }

  button {
    cursor: pointer;
    font-family: inherit;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  input, textarea, select {
    font-family: inherit;
  }

  /* Scrollbar Styles */
  ::-webkit-scrollbar {
    width: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${colors.primary[100]};
    border-radius: ${fontSizes.base};
  }

  ::-webkit-scrollbar-thumb {
    background: ${colors.red[400]};
    border-radius: ${fontSizes.base};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: ${colors.red[500]};
  }

  /* Animations */
  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slideInFromLeft {
    from {
      transform: translateX(-100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes slideInFromRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }

  @keyframes bounce {
    0%, 20%, 53%, 80%, 100% {
      transform: translate3d(0,0,0);
    }
    40%, 43% {
      transform: translate3d(0, -30px, 0);
    }
    70% {
      transform: translate3d(0, -15px, 0);
    }
    90% {
      transform: translate3d(0, -4px, 0);
    }
  }

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  @keyframes ping {
    75%, 100% {
      transform: scale(2);
      opacity: 0;
    }
  }

  .animate-fadeIn {
    animation: fadeIn 0.5s ease-in-out;
  }

  .animate-slideInFromLeft {
    animation: slideInFromLeft 0.5s ease-out;
  }

  .animate-slideInFromRight {
    animation: slideInFromRight 0.5s ease-out;
  }

  .animate-bounce {
    animation: bounce 1s infinite;
  }

  .animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }

  .animate-ping {
    animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
  }
`;