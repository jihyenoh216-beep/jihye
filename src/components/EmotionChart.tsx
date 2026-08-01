import { View } from 'react-native';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';

import { Txt } from '@/components/Txt';
import { EMOTIONS } from '@/data/emotions';
import { colors } from '@/theme';

export interface ChartPoint {
  label: string;
  value: number | null; // average emotion score 1..5, or null when no data
}

interface Props {
  data: ChartPoint[];
  width: number;
  height?: number;
}

function scoreColor(v: number): string {
  const idx = Math.round(5 - Math.max(1, Math.min(5, v))); // score5 -> EMOTIONS[0]
  return EMOTIONS[Math.max(0, Math.min(4, idx))].color;
}

export function EmotionChart({ data, width, height = 160 }: Props) {
  const padX = 22;
  const padTop = 14;
  const labelH = 22;
  const chartTop = padTop;
  const chartBottom = height - labelH;
  const innerW = width - padX * 2;

  const n = data.length;
  const x = (i: number) => (n <= 1 ? padX + innerW / 2 : padX + (innerW * i) / (n - 1));
  const y = (v: number) => chartBottom - ((v - 1) / 4) * (chartBottom - chartTop);

  const hasData = data.some((d) => d.value != null);
  if (!hasData) {
    return (
      <View style={{ height, alignItems: 'center', justifyContent: 'center' }}>
        <Txt v="small" color={colors.textMuted}>
          아직 감정 데이터가 없어요 🌱
        </Txt>
      </View>
    );
  }

  // Build line path with gaps across null values.
  let path = '';
  let started = false;
  data.forEach((d, i) => {
    if (d.value == null) {
      started = false;
      return;
    }
    const cmd = started ? 'L' : 'M';
    path += `${cmd}${x(i).toFixed(1)},${y(d.value).toFixed(1)} `;
    started = true;
  });

  const gridScores = [5, 3, 1];

  return (
    <Svg width={width} height={height}>
      {gridScores.map((s) => (
        <Line
          key={s}
          x1={padX}
          x2={width - padX}
          y1={y(s)}
          y2={y(s)}
          stroke={colors.border}
          strokeWidth={1}
          strokeDasharray="3 5"
        />
      ))}

      <Path d={path.trim()} stroke={colors.primary} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {data.map((d, i) =>
        d.value == null ? null : (
          <Circle
            key={i}
            cx={x(i)}
            cy={y(d.value)}
            r={5}
            fill={scoreColor(d.value)}
            stroke={colors.white}
            strokeWidth={2}
          />
        ),
      )}

      {data.map((d, i) => (
        <SvgText
          key={`l${i}`}
          x={x(i)}
          y={height - 6}
          fontSize={10}
          fill={colors.textMuted}
          textAnchor="middle"
          fontFamily="Jua_400Regular">
          {d.label}
        </SvgText>
      ))}
    </Svg>
  );
}
