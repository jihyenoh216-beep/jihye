import { Text, type TextProps, type TextStyle } from 'react-native';

import { type } from '@/theme';

type Variant = keyof typeof type;

interface Props extends TextProps {
  v?: Variant;
  color?: string;
  center?: boolean;
}

/** App text — applies the cute rounded font (Jua) and theme sizing by default. */
export function Txt({ v = 'body', color, center, style, ...rest }: Props) {
  const base = type[v] as TextStyle;
  return (
    <Text
      {...rest}
      style={[
        base,
        color ? { color } : null,
        center ? { textAlign: 'center' } : null,
        style,
      ]}
    />
  );
}
