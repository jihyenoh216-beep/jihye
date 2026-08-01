import { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';

import { getItem } from '@/data/items';
import type { Equipped } from '@/types';

interface Props {
  equipped: Equipped;
  size?: number;
  bob?: boolean;
}

const BODY = '#FFD8B4';
const BODY_LINE = '#F0B58A';
const CHEEK = '#FFAFC0';
const FACE = '#5B4636';

/** Cute round "마루" character built from SVG, with emoji cosmetic layers on top. */
export function Avatar({ equipped, size = 160, bob = false }: Props) {
  const bg = getItem(equipped.bg);
  const hat = getItem(equipped.hat);
  const face = getItem(equipped.face);
  const accessory = getItem(equipped.accessory);
  const pet = getItem(equipped.pet);

  const bgColors = (bg?.colors ?? ['#FFF1E0', '#FFE3C7']) as [string, string];

  const bobY = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!bob) return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bobY, {
          toValue: -1,
          duration: 1300,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(bobY, {
          toValue: 0,
          duration: 1300,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [bob, bobY]);

  const translateY = bobY.interpolate({ inputRange: [-1, 0], outputRange: [-size * 0.03, 0] });

  const charW = size * 0.64;
  const charLeft = (size - charW) / 2;
  const charTop = size * 0.26;

  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.3, overflow: 'hidden' }}>
      <LinearGradient colors={bgColors} style={StyleSheet.absoluteFill} />

      {/* background decoration sprinkles */}
      {bg?.decoEmoji ? (
        <>
          <Text style={[styles.deco, { top: size * 0.1, left: size * 0.12, fontSize: size * 0.14 }]}>
            {bg.decoEmoji}
          </Text>
          <Text style={[styles.deco, { top: size * 0.16, right: size * 0.1, fontSize: size * 0.1 }]}>
            {bg.decoEmoji}
          </Text>
          <Text
            style={[styles.deco, { bottom: size * 0.12, left: size * 0.2, fontSize: size * 0.09 }]}>
            {bg.decoEmoji}
          </Text>
        </>
      ) : null}

      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateY }] }]}>
        {/* character */}
        <View style={{ position: 'absolute', left: charLeft, top: charTop, width: charW, height: charW }}>
          <Svg width={charW} height={charW} viewBox="0 0 100 100">
            {/* ears */}
            <Path d="M24 34 L30 12 L46 26 Z" fill={BODY} stroke={BODY_LINE} strokeWidth={2} strokeLinejoin="round" />
            <Path d="M76 34 L70 12 L54 26 Z" fill={BODY} stroke={BODY_LINE} strokeWidth={2} strokeLinejoin="round" />
            {/* body/head */}
            <Ellipse cx={50} cy={56} rx={35} ry={33} fill={BODY} stroke={BODY_LINE} strokeWidth={2.5} />
            {/* cheeks */}
            <Circle cx={31} cy={62} r={6.5} fill={CHEEK} opacity={0.75} />
            <Circle cx={69} cy={62} r={6.5} fill={CHEEK} opacity={0.75} />
            {/* eyes */}
            <G>
              <Ellipse cx={39} cy={52} rx={3.6} ry={5} fill={FACE} />
              <Ellipse cx={61} cy={52} rx={3.6} ry={5} fill={FACE} />
              <Circle cx={40.4} cy={50} r={1.3} fill="#FFFFFF" />
              <Circle cx={62.4} cy={50} r={1.3} fill="#FFFFFF" />
            </G>
            {/* mouth */}
            <Path d="M44 63 Q50 69 56 63" stroke={FACE} strokeWidth={2.2} strokeLinecap="round" fill="none" />
          </Svg>
        </View>

        {/* face accessory (glasses etc.) over the eyes */}
        {face?.emoji ? (
          <Text
            style={{
              position: 'absolute',
              top: charTop + charW * 0.26,
              width: size,
              left: 0,
              textAlign: 'center',
              fontSize: charW * 0.4,
            }}>
            {face.emoji}
          </Text>
        ) : null}

        {/* hat on top of the head */}
        {hat?.emoji ? (
          <Text
            style={{
              position: 'absolute',
              top: charTop - charW * 0.28,
              width: size,
              left: 0,
              textAlign: 'center',
              fontSize: charW * 0.5,
            }}>
            {hat.emoji}
          </Text>
        ) : null}
      </Animated.View>

      {/* pet companion (bottom-left) */}
      {pet?.emoji ? (
        <Text style={{ position: 'absolute', bottom: size * 0.05, left: size * 0.05, fontSize: size * 0.2 }}>
          {pet.emoji}
        </Text>
      ) : null}

      {/* accessory (bottom-right) */}
      {accessory?.emoji ? (
        <Text style={{ position: 'absolute', bottom: size * 0.06, right: size * 0.05, fontSize: size * 0.2 }}>
          {accessory.emoji}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  deco: { position: 'absolute', opacity: 0.55 },
});
