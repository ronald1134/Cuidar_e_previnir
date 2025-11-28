import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, BarChart3 } from "lucide-react";
import {
    ToggleButton,
    StatsPanel,
    StatsCard,
    StatsHeader,
    StatsTitle,
    StatsContent,
    StatsSection,
    SectionTitle,
    StatsList,
    StatItem,
    StatItemHeader,
    StatIndicator,
    StatValue,
    StatNumber,
    StatLabel,
    ProgressContainer,
    ProgressBar,
    TargetSection,
    TargetHeader,
    TargetIndicator,
    TargetTitle,
    TargetDescription,
    TargetProgress,
    TargetItem,
    SourceInfo,
    SourceText,
    Overlay
} from './styles';

import { colors } from '../../styles/default';

interface StatItemProps {
    label: string;
    value: number;
    suffix?: string;
    color?: string;
    progress?: number;
    delay?: number;
}

const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const duration = 2000; // 2 seconds
        const steps = 60;
        const increment = value / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [value]);

    return (
        <StatNumber>
            {count.toLocaleString('pt-BR')}{suffix}
        </StatNumber>
    );
};

const StatItemComponent = ({ label, value, suffix, color = colors.red[500], progress, delay }: StatItemProps) => (
    <StatItem delay={delay}>
        <StatItemHeader>
            <StatIndicator color={color} />
            <StatValue>
                <AnimatedCounter value={value} suffix={suffix} />
            </StatValue>
        </StatItemHeader>
        <StatLabel>{label}</StatLabel>
        {progress && (
            <ProgressContainer>
                <ProgressBar value={progress} />
            </ProgressContainer>
        )}
    </StatItem>
);

export const StatsBox = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
        }
    }, [isOpen]);

    const toggleStats = () => {
        if (isOpen) {
            setIsVisible(false);
            setTimeout(() => setIsOpen(false), 300);
        } else {
            setIsOpen(true);
        }
    };

    const worldStats = [
        {
            label: "Pessoas vivendo com HIV no mundo",
            value: 39000000,
            suffix: "",
            color: colors.red[500],
            progress: 75,
            delay: 0
        },
        {
            label: "Novas infecções por HIV em 2023",
            value: 1300000,
            suffix: "",
            color: colors.orange[500],
            progress: 45,
            delay: 200
        },
        {
            label: "Mortes relacionadas à AIDS",
            value: 630000,
            suffix: "",
            color: colors.yellow[500],
            progress: 30,
            delay: 400
        }
    ];

    const brazilStats = [
        {
            label: "Pessoas com HIV no Brasil",
            value: 960000,
            suffix: "",
            color: colors.green[500],
            progress: 60,
            delay: 600
        },
        {
            label: "Casos novos por ano",
            value: 37000,
            suffix: "",
            color: colors.blue[500],
            progress: 40,
            delay: 800
        },
        {
            label: "Taxa de detecção (por 100 mil hab.)",
            value: 17.8,
            suffix: "",
            color: colors.purple[500],
            progress: 35,
            delay: 1000
        }
    ];

    return (
        <>
            <ToggleButton onClick={toggleStats} isOpen={isOpen}>
                <BarChart3 />
                {isOpen ? (
                    <ChevronLeft className="animate-pulse" />
                ) : (
                    <ChevronRight className="animate-pulse" />
                )}
            </ToggleButton>

            {isOpen && (
                <StatsPanel isVisible={isVisible}>
                    <StatsCard>
                        <StatsHeader>
                            <StatsTitle>
                                📊 Dados Estatísticos
                                <div className="animate-ping" />
                            </StatsTitle>
                        </StatsHeader>
                        <StatsContent>
                            <StatsSection>
                                <SectionTitle>🌍 Dados Mundiais</SectionTitle>
                                <StatsList>
                                    {worldStats.map((stat, index) => (
                                        <StatItemComponent key={index} {...stat} />
                                    ))}
                                </StatsList>
                            </StatsSection>

                            <StatsSection>
                                <SectionTitle color={colors.green[600]}>🇧🇷 Dados do Brasil</SectionTitle>
                                <StatsList>
                                    {brazilStats.map((stat, index) => (
                                        <StatItemComponent key={index} {...stat} />
                                    ))}
                                </StatsList>
                            </StatsSection>

                            <TargetSection>
                                <TargetHeader>
                                    <TargetIndicator />
                                    <TargetTitle>Meta 95-95-95</TargetTitle>
                                </TargetHeader>
                                <TargetDescription>
                                    95% diagnosticados, 95% em tratamento, 95% com carga viral indetectável
                                </TargetDescription>
                                <TargetProgress>
                                    <TargetItem>
                                        <span>Diagnóstico</span>
                                        <span>87%</span>
                                    </TargetItem>
                                    <ProgressContainer>
                                        <ProgressBar value={87} />
                                    </ProgressContainer>
                                    <TargetItem>
                                        <span>Tratamento</span>
                                        <span>81%</span>
                                    </TargetItem>
                                    <ProgressContainer>
                                        <ProgressBar value={81} />
                                    </ProgressContainer>
                                    <TargetItem>
                                        <span>Supressão Viral</span>
                                        <span>94%</span>
                                    </TargetItem>
                                    <ProgressContainer>
                                        <ProgressBar value={94} />
                                    </ProgressContainer>
                                </TargetProgress>
                            </TargetSection>

                            <SourceInfo>
                                <SourceText>💡 Dados atualizados em 2023</SourceText>
                                <SourceText>Fonte: UNAIDS, Ministério da Saúde</SourceText>
                            </SourceInfo>
                        </StatsContent>
                    </StatsCard>
                </StatsPanel>
            )}

            {isOpen && <Overlay onClick={toggleStats} />}
        </>
    );
};