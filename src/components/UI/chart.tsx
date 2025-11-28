//TODO: verifcar esse arquivo todo


import * as React from 'react';
import * as RechartsPrimitive from 'recharts';
import { cn } from '../../lib/utils';

/* -------------------------------------------------------------------------------------------------
 * CONSTANTES E TIPOS
 * -----------------------------------------------------------------------------------------------*/

const THEMES = { light: '', dark: '.dark' } as const;

export type ChartConfig = {
    [k: string]: {
        label?: React.ReactNode;
        icon?: React.ComponentType;
    } & (
        | { color?: string; theme?: never }
        | { color?: never; theme: Record<keyof typeof THEMES, string> }
    );
};

type ChartContextProps = {
    config: ChartConfig;
};

/* -------------------------------------------------------------------------------------------------
 * CONTEXTO DO GRÁFICO
 * -----------------------------------------------------------------------------------------------*/

const ChartContext = React.createContext<ChartContextProps | null>(null);

function useChart() {
    const context = React.useContext(ChartContext);
    if (!context) throw new Error('useChart must be used within a <ChartContainer />');
    return context;
}

/* -------------------------------------------------------------------------------------------------
 * ESTILOS GERAIS DO CONTAINER (CSS utilitário do recharts)
 * -----------------------------------------------------------------------------------------------*/

const RECHARTS_BASE_STYLES = cn(
    'flex aspect-video justify-center text-xs',
    // Ajustes para grid, ticks, outline, highlights...
    '[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground',
    "[&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50",
    '[&_.recharts-curve.recharts-tooltip-cursor]:stroke-border',
    '[&_.recharts-dot[stroke="#fff"]]:stroke-transparent',
    '[&_.recharts-layer]:outline-none',
    '[&_.recharts-polar-grid_[stroke="#ccc"]]:stroke-border',
    '[&_.recharts-radial-bar-background-sector]:fill-muted',
    '[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted',
    '[&_.recharts-reference-line_[stroke="#ccc"]]:stroke-border',
    '[&_.recharts-sector[stroke="#fff"]]:stroke-transparent',
    '[&_.recharts-sector]:outline-none',
    '[&_.recharts-surface]:outline-none'
);

/* -------------------------------------------------------------------------------------------------
 * CHART CONTAINER
 * -----------------------------------------------------------------------------------------------*/

const ChartContainer = React.forwardRef<
    HTMLDivElement,
    React.ComponentProps<'div'> & {
        config: ChartConfig;
        children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>['children'];
    }
>(({ id, className, config, children, ...props }, ref) => {
    const uniqueId = React.useId().replace(/:/g, '');
    const chartId = `chart-${id || uniqueId}`;

    return (
        <ChartContext.Provider value={{ config }}>
            <div
                data-chart={chartId}
                ref={ref}
                className={cn(RECHARTS_BASE_STYLES, className)}
                {...props}
            >
                <ChartStyle id={chartId} config={config} />
                <RechartsPrimitive.ResponsiveContainer>
                    {children}
                </RechartsPrimitive.ResponsiveContainer>
            </div>
        </ChartContext.Provider>
    );
});
ChartContainer.displayName = 'ChartContainer';

/* -------------------------------------------------------------------------------------------------
 * CHART STYLE (injeção de variáveis CSS)
 * -----------------------------------------------------------------------------------------------*/

const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
    const colorEntries = Object.entries(config).filter(([, cfg]) => cfg.color || cfg.theme);

    if (!colorEntries.length) return null;

    const css = Object.entries(THEMES)
        .map(([theme, prefix]) => {
            const vars = colorEntries
                .map(([key, cfg]) => {
                    const color = cfg.theme?.[theme as keyof typeof cfg.theme] ?? cfg.color;
                    return color ? `  --color-${key}: ${color};` : null;
                })
                .filter(Boolean)
                .join('\n');

            return `${prefix} [data-chart=${id}] {\n${vars}\n}`;
        })
        .join('\n');

    return <style dangerouslySetInnerHTML={{ __html: css }} />;
};

/* -------------------------------------------------------------------------------------------------
 * TOOLTIP (wrapper do tooltip padrão do Recharts)
 * -----------------------------------------------------------------------------------------------*/

const ChartTooltip = RechartsPrimitive.Tooltip;

const ChartTooltipContent = React.forwardRef<
    HTMLDivElement,
    React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
    React.ComponentProps<'div'> & {
        hideLabel?: boolean;
        hideIndicator?: boolean;
        indicator?: 'line' | 'dot' | 'dashed';
        nameKey?: string;
        labelKey?: string;
    }
>(
    (
        {
            active,
            payload,
            className,
            indicator = 'dot',
            hideLabel = false,
            hideIndicator = false,
            label,
            labelFormatter,
            labelClassName,
            formatter,
            color,
            nameKey,
            labelKey,
        },
        ref
    ) => {
        const { config } = useChart();
        if (!active || !payload?.length) return null;

        const tooltipLabel = React.useMemo(() => {
            if (hideLabel || !payload.length) return null;

            const item = payload[0];
            const key = labelKey || item.dataKey || item.name || 'value';
            const cfg = getPayloadConfig(config, item, key);
            const rawValue = typeof label === 'string' ? config[label]?.label || label : cfg?.label;

            if (labelFormatter) {
                return <div className={cn('font-medium', labelClassName)}>{labelFormatter(rawValue, payload)}</div>;
            }

            return rawValue ? <div className={cn('font-medium', labelClassName)}>{rawValue}</div> : null;
        }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);

        const nestLabel = payload.length === 1 && indicator !== 'dot';

        return (
            <div
                ref={ref}
                className={cn(
                    'grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl',
                    className
                )}
            >
                {!nestLabel && tooltipLabel}

                <div className="grid gap-1.5">
                    {payload.map((item, index) => {
                        const key = nameKey || item.name || item.dataKey || 'value';
                        const cfg = getPayloadConfig(config, item, key);
                        const indicatorColor = color || item.payload.fill || item.color;

                        return (
                            <div
                                key={item.dataKey}
                                className={cn(
                                    'flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground',
                                    indicator === 'dot' && 'items-center'
                                )}
                            >
                                {formatter && item.value !== undefined ? (
                                    formatter(item.value, item.name, item, index, item.payload)
                                ) : (
                                    <>
                                        {cfg?.icon ? (
                                            <cfg.icon />
                                        ) : (
                                            !hideIndicator && (
                                                <Indicator
                                                    indicator={indicator}
                                                    color={indicatorColor}
                                                    nest={nestLabel}
                                                />
                                            )
                                        )}

                                        <div className={cn('flex flex-1 justify-between leading-none', nestLabel ? 'items-end' : 'items-center')}>
                                            <div className="grid gap-1.5">
                                                {nestLabel && tooltipLabel}
                                                <span className="text-muted-foreground">{cfg?.label || item.name}</span>
                                            </div>

                                            {item.value && (
                                                <span className="font-mono font-medium tabular-nums text-foreground">
                                                    {item.value.toLocaleString()}
                                                </span>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    }
);
ChartTooltipContent.displayName = 'ChartTooltipContent';

/* -------------------------------------------------------------------------------------------------
 * INDICADOR
 * -----------------------------------------------------------------------------------------------*/

function Indicator({
    indicator,
    color,
    nest,
}: {
    indicator: 'line' | 'dot' | 'dashed';
    color: string;
    nest: boolean;
}) {
    return (
        <div
            className={cn('shrink-0 rounded-[2px] border-[--color-border] bg-[--color-bg]', {
                'h-2.5 w-2.5': indicator === 'dot',
                'w-1': indicator === 'line',
                'w-0 border-[1.5px] border-dashed bg-transparent': indicator === 'dashed',
                'my-0.5': nest && indicator === 'dashed',
            })}
            style={
                {
                    '--color-bg': color,
                    '--color-border': color,
                } as React.CSSProperties
            }
        />
    );
}

/* -------------------------------------------------------------------------------------------------
 * LEGEND
 * -----------------------------------------------------------------------------------------------*/

const ChartLegend = RechartsPrimitive.Legend;

const ChartLegendContent = React.forwardRef<
    HTMLDivElement,
    React.ComponentProps<'div'> &
    Pick<RechartsPrimitive.LegendProps, 'payload' | 'verticalAlign'> & {
        hideIcon?: boolean;
        nameKey?: string;
    }
>(({ className, hideIcon = false, payload, verticalAlign = 'bottom', nameKey }, ref) => {
    const { config } = useChart();
    if (!payload?.length) return null;

    return (
        <div
            ref={ref}
            className={cn(
                'flex items-center justify-center gap-4',
                verticalAlign === 'top' ? 'pb-3' : 'pt-3',
                className
            )}
        >
            {payload.map((item) => {
                const key = nameKey || item.dataKey || 'value';
                const cfg = getPayloadConfig(config, item, key);

                return (
                    <div key={item.value} className="flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground">
                        {!hideIcon && cfg?.icon ? (
                            <cfg.icon />
                        ) : (
                            <div className="h-2 w-2 shrink-0 rounded-[2px]" style={{ backgroundColor: item.color }} />
                        )}
                        {cfg?.label}
                    </div>
                );
            })}
        </div>
    );
});
ChartLegendContent.displayName = 'ChartLegendContent';

/* -------------------------------------------------------------------------------------------------
 * HELPERS
 * -----------------------------------------------------------------------------------------------*/

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getPayloadConfig(config: ChartConfig, payload: any, key: string) {
    if (!payload || typeof payload !== 'object') return undefined;

    const purePayload = payload.payload && typeof payload.payload === 'object'
        ? payload.payload
        : undefined;

    let finalKey = key;

    if (typeof payload[key] === 'string') {
        finalKey = payload[key];
    } else if (purePayload && typeof purePayload[key] === 'string') {
        finalKey = purePayload[key];
    }

    return config[finalKey] || config[key];
}

/* -------------------------------------------------------------------------------------------------
 * EXPORTS
 * -----------------------------------------------------------------------------------------------*/

export {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    ChartLegend,
    ChartLegendContent,
    ChartStyle,
};
