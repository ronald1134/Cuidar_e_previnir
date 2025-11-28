import styled from 'styled-components';
import { colors, spacing, fontSizes } from '../../styles/default';

export const FooterContainer = styled.footer`
  background: ${colors.primary[200]};
  border-top: 4px solid ${colors.red[500]};
  padding: ${spacing[4]};
  text-align: center;
  font-size: ${fontSizes.sm};
  color: ${colors.gray[700]};
`;