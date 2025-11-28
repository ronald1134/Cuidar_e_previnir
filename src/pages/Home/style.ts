import styled from 'styled-components';
import { colors, spacing, fontSizes, fontWeights, borderRadius, shadows, breakpoints } from '../../styles/default';

export const MainContainer = styled.main`
  padding: ${spacing[8]};
  max-width: 1024px;
  margin: 0 auto;
`;

export const PageTitle = styled.h2`
  font-size: ${fontSizes['3xl']};
  font-weight: ${fontWeights.bold};
  color: ${colors.red[600]};
  margin-bottom: ${spacing[6]};
  text-align: center;
`;

export const CardsGrid = styled.div`
  display: grid;
  gap: ${spacing[6]};
  grid-template-columns: 1fr;

  @media (min-width: ${breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const CallToActionBox = styled.div`
  text-align: center;
  margin-top: ${spacing[8]};
  padding: ${spacing[6]};
  background: linear-gradient(135deg, ${colors.primary[100]} 0%, ${colors.primary[200]} 100%);
  border-radius: ${borderRadius['2xl']};
  box-shadow: ${shadows.lg};
`;

export const CallToActionTitle = styled.p`
  font-size: ${fontSizes.lg};
  font-weight: ${fontWeights.semibold};
  color: ${colors.red[600]};
  margin: 0;
`;

export const CallToActionText = styled.p`
  color: ${colors.gray[700]};
  margin-top: ${spacing[2]};
  margin-bottom: 0;
`;

export const InfoBox = styled.div`
  margin-top: ${spacing[8]};
  padding: ${spacing[6]};
  background: linear-gradient(135deg, ${colors.blue[50]} 0%, ${colors.blue[100]} 100%);
  border-radius: ${borderRadius['2xl']};
  border-left: 4px solid ${colors.blue[500]};
`;

export const InfoBoxTitle = styled.h3`
  font-size: ${fontSizes.xl};
  font-weight: ${fontWeights.bold};
  color: ${colors.blue[600]};
  margin-bottom: ${spacing[3]};
`;

export const InfoBoxText = styled.p`
  color: ${colors.gray[700]};
  line-height: 1.6;
  margin: 0;
`;