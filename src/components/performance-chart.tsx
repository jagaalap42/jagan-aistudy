"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { quizHistory } from '@/lib/data';
import { format } from 'date-fns';

const chartData = [...quizHistory]
    .sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .map(q => ({
    date: format(new Date(q.timestamp), 'MMM d'),
    score: Math.round((q.score / q.total) * 100)
}));

const chartConfig = {
    score: {
        label: 'Score',
        color: 'hsl(var(--primary))',
    },
} satisfies ChartConfig;

export default function PerformanceChart() {
    return (
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="date"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                    />
                    <YAxis
                        stroke="hsl(var(--muted-foreground))"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        tickFormatter={(value) => `${value}%`}
                    />
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent 
                            indicator="dot" 
                            labelFormatter={(label, payload) => `${payload[0]?.payload.date}: ${payload[0]?.value}%`}
                            hideLabel
                        />}
                    />
                    <Bar dataKey="score" fill="var(--color-score)" radius={4} />
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    )
}
