import styled from 'styled-components';
import { colors, spacing, fontSizes, fontWeights, borderRadius, shadows } from '../../styles/default';

export const MainContainer = styled.main`
  padding: ${spacing[8]};
  max-width: 768px;
  margin: 0 auto;
  text-align: center;
`;

export const QuizCard = styled.div`
  background: ${colors.white};
  border-radius: ${borderRadius['2xl']};
  box-shadow: ${shadows.lg};
  border: none;
  overflow: hidden;
`;

export const QuizHeader = styled.div`
  text-align: center;
  padding: ${spacing[6]} ${spacing[6]} ${spacing[4]} ${spacing[6]};
`;

export const QuizTitle = styled.h2`
  font-size: ${fontSizes['2xl']};
  color: ${colors.red[600]};
  margin-bottom: ${spacing[4]};
`;

export const ProgressContainer = styled.div`
  width: 100%;
  background: ${colors.primary[200]};
  border-radius: ${borderRadius.full};
  height: ${spacing[3]};
  margin-top: ${spacing[4]};
  overflow: hidden;
`;

export const ProgressBar = styled.div<{ progress: number }>`
  background: ${colors.red[600]};
  height: ${spacing[3]};
  border-radius: ${borderRadius.full};
  transition: width 0.3s ease-in-out;
  width: ${props => props.progress}%;
`;

export const QuizContent = styled.div`
  padding: 0 ${spacing[6]} ${spacing[6]} ${spacing[6]};
  display: flex;
  flex-direction: column;
  gap: ${spacing[6]};
`;

export const QuestionText = styled.h3`
  font-size: ${fontSizes.xl};
  font-weight: ${fontWeights.semibold};
  color: ${colors.gray[800]};
  text-align: center;
  line-height: 1.6;
  margin: 0;
`;

export const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing[3]};
`;

export const OptionButton = styled.button`
  padding: ${spacing[4]};
  font-size: ${fontSizes.lg};
  border: 2px solid ${colors.red[300]};
  background: ${colors.white};
  color: ${colors.red[600]};
  border-radius: ${borderRadius.xl};
  transition: all 0.2s ease-in-out;
  cursor: pointer;
  display: flex;
  align-items: center;
  text-align: left;

  &:hover {
    background: ${colors.red[50]};
    border-color: ${colors.red[500]};
    transform: translateY(-1px);
    box-shadow: ${shadows.md};
  }

  &:active {
    transform: translateY(0);
  }
`;

export const OptionLabel = styled.span`
  font-weight: ${fontWeights.semibold};
  color: ${colors.red[600]};
  margin-right: ${spacing[3]};
  min-width: ${spacing[6]};
`;

export const ResultContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${spacing[4]};
`;

export const ResultScore = styled.div`
  font-size: ${fontSizes['6xl']};
  font-weight: ${fontWeights.bold};
  color: ${colors.red[600]};
`;

export const ResultText = styled.p`
  font-size: ${fontSizes.xl};
  color: ${colors.gray[700]};
  margin: 0;
`;

export const ResultMessage = styled.p`
  font-size: ${fontSizes.lg};
  color: ${colors.gray[600]};
  font-style: italic;
  margin: 0;
`;

export const RestartButton = styled.button`
  background: ${colors.red[600]};
  color: ${colors.white};
  padding: ${spacing[3]} ${spacing[8]};
  font-size: ${fontSizes.lg};
  font-weight: ${fontWeights.semibold};
  border: none;
  border-radius: ${borderRadius.xl};
  margin-top: ${spacing[6]};
  cursor: pointer;
  transition: all 0.2s ease-in-out;

  &:hover {
    background: ${colors.red[700]};
    transform: translateY(-1px);
    box-shadow: ${shadows.lg};
  }

  &:active {
    transform: translateY(0);
  }
`;