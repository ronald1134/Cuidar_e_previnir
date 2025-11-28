import styled from 'styled-components';
import { colors, spacing, fontSizes, fontWeights } from '../../styles/default';

export const HeaderContainer = styled.header`
  background: ${colors.primary[200]};
  border-bottom: 4px solid ${colors.red[500]};
  padding: ${spacing[6]};
  text-align: center;
`;

export const Title = styled.h1`
  font-size: ${fontSizes['4xl']};
  font-weight: ${fontWeights.bold};
  color: ${colors.red[600]};
  margin-bottom: ${spacing[2]};
`;

export const Subtitle = styled.p`
  font-size: ${fontSizes.lg};
  color: ${colors.gray[700]};
`;