import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import colors from '../../constants/colors';
import VeltroBrandHeader from '../../components/common/VeltroBrandHeader';

export default function CollectionsScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <VeltroBrandHeader />
      <Text style={styles.title}>Collections</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Coming soon</Text>
        <Text style={styles.body}>A place to group related bookmarks is on the roadmap.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, padding: 24, paddingTop: 38 },
  title: { color: colors.text, fontSize: 30, fontWeight: '700', marginTop: 0 },
  card: { marginTop: 30, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border, borderRadius: 22, padding: 20 },
  cardTitle: { color: colors.text, fontWeight: '700', fontSize: 17 },
  body: { color: colors.muted, fontSize: 14, lineHeight: 21, marginTop: 8 },
});
