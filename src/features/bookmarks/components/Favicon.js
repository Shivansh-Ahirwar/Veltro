import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { getFaviconUrl } from '../../../services/bookmarksApi';

export default function Favicon({ url, faviconUrl, title }) {
  const [failed, setFailed] = useState(false);
  const source = faviconUrl || getFaviconUrl(url);
  if (!source || failed) {
    return <View style={styles.fallback}><Text style={styles.initial}>{title?.[0]?.toUpperCase() || 'W'}</Text></View>;
  }
  return <View style={styles.container}><Image source={{ uri: source }} style={styles.image} onError={() => setFailed(true)} /></View>;
}

const styles = StyleSheet.create({
  container: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#F0F0F0', alignItems: 'center', justifyContent: 'center' },
  image: { width: 24, height: 24 },
  fallback: { width: 42, height: 42, borderRadius: 12, backgroundColor: '#F0F0F0', alignItems: 'center', justifyContent: 'center' },
  initial: { color: '#111111', fontSize: 17, fontWeight: '700' },
});
