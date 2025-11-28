import styled from 'styled-components';
import { colors, spacing, borderRadius, shadows, fontSizes, fontWeights, breakpoints } from '../../styles/default';

export const ToggleButton = styled.button<{ isOpen: boolean }>`
  position: fixed;
  left: ${spacing[4]};
  top: ${spacing[32]};
  z-index: 20;
  background: ${colors.red[600]};
  color: ${colors.white};
  padding: ${spacing[3]};
  border-radius: ${borderRadius.full};
  box-shadow: ${shadows.lg};
  border: none;
  transition: all 0.3s ease-in-out;
  transform: translateX(${props => props.isOpen ? spacing[80] : '0'});
  display: flex;
  align-items: center;
  gap: ${spacing[2]};

  &:hover {
    background: ${colors.red[700]};
    box-shadow: ${shadows.xl};
  }

  svg {
    width: ${spacing[4]};
    height: ${spacing[4]};
  }

  .animate-pulse {
    animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
  }
`;

export const StatsPanel = styled.div<{ isVisible: boolean }>`
  position: fixed;
  left: ${spacing[4]};
  top: ${spacing[24]};
  width: ${spacing[80]};
  z-index: 10;
  transition: all 0.5s ease-in-out;
  transform: translateX(${props => props.isVisible ? '0' : '-100%'});
  opacity: ${props => props.isVisible ? 1 : 0};
`;

export const StatsCard = styled.div`
  background: linear-gradient(135deg, ${colors.primary[50]} 0%, ${colors.primary[100]} 100%);
  border: 2px solid ${colors.primary[200]};
  border-radius: ${borderRadius['2xl']};
  box-shadow: ${shadows.xl};
  overflow: hidden;
`;

export const StatsHeader = styled.div`
  padding: ${spacing[4]} ${spacing[6]} ${spacing[3]} ${spacing[6]};
`;

export const StatsTitle = styled.h3`
  font-size: ${fontSizes.lg};
  color: ${colors.red[600]};
  display: flex;
  align-items: center;
  gap: ${spacing[2]};
  margin: 0;

  .animate-ping {
    width: ${spacing[2]};
    height: ${spacing[2]};
    background: ${colors.red[500]};
    border-radius: ${borderRadius.full};
    animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
  }
`;

export const StatsContent = styled.div`
  padding: 0 ${spacing[6]} ${spacing[6]} ${spacing[6]};
  max-height: ${spacing[96]};
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: ${spacing[6]};
`;

export const StatsSection = styled.div``;

export const SectionTitle = styled.h4<{ color?: string }>`
  font-weight: ${fontWeights.semibold};
  color: ${props => props.color || colors.red[600]};
  margin-bottom: ${spacing[3]};
  display: flex;
  align-items: center;
  gap: ${spacing[2]};
`;

export const StatsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing[3]};
`;

export const StatItem = styled.div<{ delay?: number }>`
  padding: ${spacing[4]};
  background: ${colors.white};
  border-radius: ${borderRadius.xl};
  box-shadow: ${shadows.sm};
  border: 1px solid ${colors.primary[100]};
  animation: slideInFromLeft 0.5s ease-out;
  animation-delay: ${props => props.delay || 0}ms;
  animation-fill-mode: both;
`;

export const StatItemHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${spacing[2]};
`;

export const StatIndicator = styled.div<{ color: string }>`
  width: ${spacing[3]};
  height: ${spacing[3]};
  border-radius: ${borderRadius.full};
  background: ${props => props.color};
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
`;

export const StatValue = styled.div`
  text-align: right;
`;

export const StatNumber = styled.span`
  font-weight: ${fontWeights.bold};
  font-size: ${fontSizes['2xl']};
  color: ${colors.gray[800]};
`;

export const StatLabel = styled.p`
  font-size: ${fontSizes.sm};
  color: ${colors.gray[600]};
  margin: ${spacing[2]} 0;
`;

export const ProgressContainer = styled.div`
  width: 100%;
  height: ${spacing[2]};
  background: ${colors.gray[200]};
  border-radius: ${borderRadius.full};
  overflow: hidden;
`;

export const ProgressBar = styled.div<{ value: number }>`
  height: 100%;
  background: ${colors.red[500]};
  border-radius: ${borderRadius.full};
  width: ${props => props.value}%;
  transition: width 0.5s ease-in-out;
`;

export const TargetSection = styled.div`
  padding: ${spacing[4]};
  background: linear-gradient(135deg, ${colors.green[100]} 0%, ${colors.blue[100]} 100%);
  border-radius: ${borderRadius.xl};
  border: 1px solid ${colors.green[200]};
`;

export const TargetHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing[2]};
  margin-bottom: ${spacing[2]};
`;

export const TargetIndicator = styled.div`
  width: ${spacing[3]};
  height: ${spacing[3]};
  background: ${colors.green[500]};
  border-radius: ${borderRadius.full};
  animation: bounce 1s infinite;
`;

export const TargetTitle = styled.span`
  font-weight: ${fontWeights.semibold};
  color: ${colors.green[700]};
`;

export const TargetDescription = styled.p`
  font-size: ${fontSizes.xs};
  color: ${colors.gray[600]};
  margin-bottom: ${spacing[2]};
`;

export const TargetProgress = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing[2]};
`;

export const TargetItem = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: ${fontSizes.xs};
  color: ${colors.gray[700]};
`;

export const SourceInfo = styled.div`
  text-align: center;
  padding: ${spacing[3]};
  background: ${colors.primary[100]};
  border-radius: ${borderRadius.xl};
`;

export const SourceText = styled.p`
  font-size: ${fontSizes.xs};
  color: ${colors.gray[600]};
  margin: 0;

  &:first-child {
    margin-bottom: ${spacing[1]};
  }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.2);
  z-index: 5;

  @media (min-width: ${breakpoints.lg}) {
    display: none;
  }
`;