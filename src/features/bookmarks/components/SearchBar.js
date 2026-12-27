import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import ActionIcon from '../../../components/common/ActionIcon';

export default function SearchBar({ value, onChangeText }) {
  return (
    <View style={styles.container}>
      <ActionIcon name="search" color="#777777" size={19} />
      <TextInput
        accessibilityLabel="Search bookmarks"
        value={value}
        onChangeText={onChangeText}
        placeholder="Search bookmarks"
        placeholderTextColor="#777777"
        returnKeyType="search"
        style={styles.input}
      />
      {!!value && (
        <Pressable accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={10} onPress={() => onChangeText('')} style={styles.clear}>
          <ActionIcon name="clear" color="#777777" size={16} />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { height: 50, borderRadius: 16, backgroundColor: '#F5F5F5', borderWidth: 1, borderColor: '#E6E6E6', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, gap: 10 },
  input: { flex: 1, height: '100%', color: '#111111', fontSize: 15 },
  clear: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: '#E9E9E9' },
});
