import { useRef, useState } from 'react';
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { bookmarksApi, getErrorMessage } from '../../../services/bookmarksApi';

const URL_PATTERN = /^https?:\/\/[^\s.]+(?:\.[^\s.]+)+/i;

function BookmarkForm({ bookmark, categories, onClose, onSaved }) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(null);
  const [favorite, setFavorite] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [duplicatePending, setDuplicatePending] = useState(false);
  const saving = useRef(false);

  const submit = async (allowDuplicate = false) => {
    if (saving.current) return;
    if (!title.trim()) return setError('Enter a title.');
    const normalized = url.trim().match(/^https?:\/\//i) ? url.trim() : `https://${url.trim()}`;
    if (!URL_PATTERN.test(normalized)) return setError('Enter a valid website URL.');
    if (!categoryId) return setError('Choose a category.');
    saving.current = true; setError(''); setBusy(true);
    try {
      if (!bookmark && !allowDuplicate) {
        const existing = await bookmarksApi.list({ duplicateUrl: normalized });
        if (existing.length) { setDuplicatePending(true); setBusy(false); return; }
      }
      const payload = { title: title.trim(), url: normalized, description: description.trim() || null, categoryId, favorite, faviconUrl: null };
      if (bookmark) await bookmarksApi.update(bookmark.id, payload);
      else await bookmarksApi.create(payload);
      await onSaved(); onClose();
    } catch (e) { setError(getErrorMessage(e)); }
    finally { saving.current = false; setBusy(false); }
  };

  return <View style={styles.backdrop}><View style={styles.sheet}>
      <View style={styles.handle} />
      <View style={styles.heading}><Text style={styles.title}>{bookmark ? 'Edit bookmark' : 'Add bookmark'}</Text><Pressable onPress={onClose}><Text style={styles.close}>×</Text></Pressable></View>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Field label="Title" value={title} onChangeText={setTitle} placeholder="Website name" />
        <Field label="Website URL" value={url} onChangeText={setUrl} placeholder="https://example.com" autoCapitalize="none" keyboardType="url" />
        <Field label="Description (optional)" value={description} onChangeText={setDescription} placeholder="What you saved it for" multiline />
        <Text style={styles.label}>Category</Text>
        <View style={styles.chips}>{categories.map((category) => <Pressable key={category.id} onPress={() => setCategoryId(category.id)} style={[styles.chip, categoryId === category.id && styles.selected]}><Text style={[styles.chipText, categoryId === category.id && styles.selectedText]}>{category.name}</Text></Pressable>)}</View>
        <View style={styles.favoriteRow}><Text style={styles.label}>Favorite</Text><Switch value={favorite} onValueChange={setFavorite} trackColor={{ true: '#000000' }} /></View>
        {!!error && <Text style={styles.error}>{error}</Text>}
        {duplicatePending ? <View style={styles.duplicate}><Text style={styles.error}>This website already exists. Save another copy?</Text><View style={styles.actions}><Pressable style={styles.secondary} onPress={() => setDuplicatePending(false)}><Text style={styles.secondaryText}>Go back</Text></Pressable><Pressable style={styles.primary} disabled={busy} onPress={() => submit(true)}>{busy ? <ActivityIndicator color="#000000" /> : <Text style={styles.primaryText}>Save anyway</Text>}</Pressable></View></View> : <Pressable style={styles.primary} disabled={busy} onPress={() => submit()}>{busy ? <ActivityIndicator color="#000000" /> : <Text style={styles.primaryText}>{bookmark ? 'Save changes' : 'Save bookmark'}</Text>}</Pressable>}
      </ScrollView>
    </View></View>;
}

export default function BookmarkModal({ visible, ...props }) {
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={props.onClose}>
    {visible ? <BookmarkForm key={props.bookmark?.id || 'new'} {...props} /> : null}
  </Modal>;
}

function Field({ label, multiline, ...props }) { return <View style={styles.field}><Text style={styles.label}>{label}</Text><TextInput {...props} multiline={multiline} style={[styles.input, multiline && styles.multiline]} placeholderTextColor="#777777" /></View>; }

const styles = StyleSheet.create({ backdrop:{flex:1,justifyContent:'flex-end',backgroundColor:'#00000066'},sheet:{maxHeight:'92%',backgroundColor:'#FFFFFF',borderTopLeftRadius:26,borderTopRightRadius:26,padding:22},handle:{alignSelf:'center',width:40,height:4,borderRadius:4,backgroundColor:'#C9C9C9',marginBottom:18},heading:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:18},title:{color:'#111111',fontSize:22,fontWeight:'700'},close:{color:'#333333',fontSize:30,lineHeight:32},field:{marginBottom:14},label:{color:'#333333',fontSize:13,fontWeight:'600',marginBottom:7},input:{backgroundColor:'#F3F3F3',borderRadius:12,paddingHorizontal:14,paddingVertical:13,color:'#111111',fontSize:15},multiline:{minHeight:80,textAlignVertical:'top'},chips:{flexDirection:'row',flexWrap:'wrap',gap:8,marginBottom:12},chip:{paddingVertical:8,paddingHorizontal:12,borderRadius:20,backgroundColor:'#F1F1F1'},selected:{backgroundColor:'#000000'},chipText:{color:'#333333',fontSize:13},selectedText:{color:'#FFFFFF',fontWeight:'700'},favoriteRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginVertical:8},primary:{minHeight:48,justifyContent:'center',alignItems:'center',backgroundColor:'#000000',borderRadius:14,marginTop:10},primaryText:{color:'#FFFFFF',fontWeight:'700'},secondary:{minHeight:44,justifyContent:'center',paddingHorizontal:16,borderRadius:12,backgroundColor:'#EEEEEE'},secondaryText:{color:'#111111',fontWeight:'600'},error:{color:'#B42318',marginTop:8},duplicate:{paddingVertical:10},actions:{flexDirection:'row',justifyContent:'flex-end',alignItems:'center',gap:10,marginTop:8}});
