import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, fontSizes, fontWeights } from '../../styles/default';

export const CardContainer = styled.div`
  background: ${colors.white};
  border-radius: ${borderRadius['2xl']};
  box-shadow: ${shadows.lg};
  margin: ${spacing[4]} 0;
  border: none;
  overflow: hidden;
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${shadows.xl};
  }
`;

export const CardHeader = styled.div`
  padding: ${spacing[6]} ${spacing[6]} ${spacing[3]} ${spacing[6]};
`;

export const CardTitle = styled.h3`
  color: ${colors.red[600]};
  font-size: ${fontSizes.xl};
  font-weight: ${fontWeights.bold};
  margin-bottom: 0;
`;

export const CardContent = styled.div`
  padding: 0 ${spacing[6]} ${spacing[6]} ${spacing[6]};
`;

export const CardText = styled.p`
  color: ${colors.gray[700]};
  line-height: 1.6;
  margin: 0;
`;