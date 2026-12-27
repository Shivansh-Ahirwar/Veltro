import { StyleSheet, Text } from 'react-native';

/** Shared Veltro brand name, rendered with the bundled Allura script font. */
export default function VeltroWordmark({
  color = '#073B2C',
  size = 54,
  style,
  ...textProps
}) {
  return (
    <Text
      accessibilityRole="text"
      {...textProps}
      style={[styles.wordmark, { color, fontSize: size }, style]}
    >
      Veltro
    </Text>
  );
}

const styles = StyleSheet.create({
  wordmark: {
    marginTop: 20,
    fontFamily: 'Allura',
    fontWeight: '400',
    includeFontPadding: false,
  },
});
