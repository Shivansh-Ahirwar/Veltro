import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import colors from '../../constants/colors';

const ICONS = {
  Home: () => <><Path d="m3 10 9-7 9 7" /><Path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
  Bookmarks: (color) => <Path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z" fill={color} fillOpacity={color === colors.accent ? 0.16 : 0} />,
  Collections: () => <><Rect x="3.5" y="3.5" width="7" height="7" rx="2" /><Rect x="13.5" y="3.5" width="7" height="7" rx="2" /><Rect x="3.5" y="13.5" width="7" height="7" rx="2" /><Rect x="13.5" y="13.5" width="7" height="7" rx="2" /></>,
  Settings: () => <><Path d="M4 6h16M4 12h16M4 18h16" /><Circle cx="9" cy="6" r="2" fill={colors.dock} /><Circle cx="15" cy="12" r="2" fill={colors.dock} /><Circle cx="10" cy="18" r="2" fill={colors.dock} /></>,
};

export default function FloatingDock({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.barArea, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <View style={styles.dock}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel ?? options.title ?? route.name;
          const focused = state.index === index;
          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
          };
          return <DockItem key={route.key} label={label} focused={focused} onPress={onPress} />;
        })}
      </View>
    </View>
  );
}

function DockItem({ label, focused, onPress }) {
  const [scale] = useState(() => new Animated.Value(focused ? 1 : 0.92));
  useEffect(() => {
    const animation = Animated.spring(scale, { toValue: focused ? 1 : 0.92, useNativeDriver: true, damping: 15, stiffness: 190 });
    animation.start();
    return () => animation.stop();
  }, [focused, scale]);
  const tint = focused ? colors.onDock : '#A0A0A0';
  return (
    <Pressable accessibilityRole="tab" accessibilityState={{ selected: focused }} accessibilityLabel={label} onPress={onPress} style={styles.item}>
      <Animated.View style={[styles.iconWrap, focused && styles.iconWrapActive, { transform: [{ scale }] }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={tint} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round">
          {ICONS[label]?.(tint)}
        </Svg>
      </Animated.View>
      <Text style={[styles.label, focused && styles.labelActive]}>{label}</Text>
      {focused && <View style={styles.activeDot} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  barArea: { flex: 1, justifyContent: 'flex-end', paddingHorizontal: 18, paddingTop: 6 },
  dock: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    backgroundColor: 'rgba(5, 5, 5, 0.97)',
    shadowColor: '#000000',
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, paddingVertical: 5 },
  iconWrap: { width: 34, height: 31, alignItems: 'center', justifyContent: 'center', borderRadius: 12 },
  iconWrapActive: { backgroundColor: 'rgba(255, 255, 255, 0.14)' },
  label: { color: colors.muted, fontSize: 10, fontWeight: '500' },
  labelActive: { color: colors.onDock, fontWeight: '700' },
  activeDot: { position: 'absolute', bottom: 0, width: 3, height: 3, borderRadius: 2, backgroundColor: colors.onDock },
});
