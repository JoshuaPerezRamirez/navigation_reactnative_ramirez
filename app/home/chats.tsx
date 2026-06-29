import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ALL_CHATS = [
  {
    id: '1',
    name: 'Doc Calvin Placio',
    preview: 'Ayan, mas mabuti para mabilis natin ma-finalize...',
    messages: [
      { id: 'm1', text: 'Doc, kamusta ang schedule natin bukas?', fromMe: true },
      { id: 'm2', text: 'Ayan, mas mabuti para mabilis natin ma-finalize ang lahat.', fromMe: false },
      { id: 'm3', text: 'Sige Doc, salamat!', fromMe: true },
    ],
  },
  {
    id: '2',
    name: 'Doc Harrold Chaps',
    preview: 'Sige, i-send mo na lang sa email ko yung draft...',
    messages: [
      { id: 'm1', text: 'Doc, may draft na ako ng report.', fromMe: true },
      { id: 'm2', text: 'Sige, i-send mo na lang sa email ko yung draft.', fromMe: false },
      { id: 'm3', text: 'Ok Doc, padala na.', fromMe: true },
    ],
  },
  {
    id: '3',
    name: 'Doc Oliver',
    preview: 'Naka-leave ako bukas, sa Huwebes na natin itulo...',
    messages: [
      { id: 'm1', text: 'Hello Doc! Magtatanong lang po sana ako tungkol sa schedule niyo.', fromMe: true },
      { id: 'm2', text: 'Good day! Libre ako mamayang 2:00 PM onwards.', fromMe: false },
      { id: 'm3', text: 'Sige po Doc, copy po. Meeting tayo mamaya ah.', fromMe: true },
      { id: 'm4', text: 'See you later!', fromMe: false },
    ],
  },
];

export default function App() {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [inputText, setInputText] = useState('');
  const [chats, setChats] = useState(ALL_CHATS);

  const filteredChats = chats.filter(
    (chat) =>
      chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.preview.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentChat = chats.find((c) => c.id === activeChat);

  const sendMessage = () => {
    if (!inputText.trim() || !activeChat) return;
    const newMessage = { id: `m${Date.now()}`, text: inputText.trim(), fromMe: true };
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === activeChat
          ? { ...chat, messages: [...chat.messages, newMessage], preview: inputText.trim() }
          : chat
      )
    );
    setInputText('');
  };

  if (currentChat) {
    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={90}
      >
        {/* Chat Header */}
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => setActiveChat(null)} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
          <View style={styles.chatHeaderAvatar} />
          <Text style={styles.chatHeaderName}>{currentChat.name}</Text>
        </View>

        {/* Messages */}
        <FlatList
          data={currentChat.messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.messageList}
          renderItem={({ item }) => (
            <View style={[styles.bubble, item.fromMe ? styles.bubbleMe : styles.bubbleThem]}>
              <Text style={[styles.bubbleText, item.fromMe ? styles.bubbleTextMe : styles.bubbleTextThem]}>
                {item.text}
              </Text>
            </View>
          )}
        />

        {/* Input */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.messageInput}
            placeholder="Aa"
            placeholderTextColor="#9CA3AF"
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
          />
          <TouchableOpacity onPress={sendMessage} style={styles.sendBtn}>
            <Ionicons name="send" size={18} color="#2563EB" />
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchWrapper}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          placeholder="Search"
          placeholderTextColor="#9CA3AF"
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={18} color="#9CA3AF" />
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.sectionLabel}>Message List</Text>

      <FlatList
        data={filteredChats}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Walang nahanap na chat.</Text>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chatItem}
            activeOpacity={0.7}
            onPress={() => setActiveChat(item.id)}
          >
            <View style={styles.avatar} />
            <View style={styles.chatInfo}>
              <Text style={styles.chatName}>{item.name}</Text>
              <Text style={styles.chatPreview} numberOfLines={1}>
                {item.preview}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

  // Chat list
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 50,
    paddingHorizontal: 14,
    paddingVertical: 10,
    margin: 16,
    marginBottom: 8,
  },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, color: '#1a1a1a' },
  sectionLabel: { fontSize: 16, fontWeight: '700', color: '#111827', marginLeft: 16, marginBottom: 6 },
  separator: { height: 1, backgroundColor: '#F3F4F6' },
  chatItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 16 },
  avatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#D1D5DB', marginRight: 14 },
  chatInfo: { flex: 1 },
  chatName: { fontSize: 15, fontWeight: '700', color: '#111827', marginBottom: 4 },
  chatPreview: { fontSize: 14, color: '#6B7280' },
  emptyText: { textAlign: 'center', color: '#9CA3AF', marginTop: 40, fontSize: 14 },

  // Chat view
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7C3AED',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  backBtn: { marginRight: 12 },
  chatHeaderAvatar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#C4B5FD', marginRight: 10 },
  chatHeaderName: { fontSize: 16, fontWeight: '700', color: '#fff', flex: 1 },
  messageList: { padding: 16, paddingBottom: 8 },
  bubble: { maxWidth: '78%', borderRadius: 18, paddingHorizontal: 14, paddingVertical: 10, marginBottom: 10 },
  bubbleMe: { backgroundColor: '#2563EB', alignSelf: 'flex-end', borderBottomRightRadius: 4 },
  bubbleThem: { backgroundColor: '#F3F4F6', alignSelf: 'flex-start', borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 15, lineHeight: 20 },
  bubbleTextMe: { color: '#fff' },
  bubbleTextThem: { color: '#111827' },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: '#E5E7EB',
  },
  messageInput: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
    marginRight: 10,
  },
  sendBtn: { padding: 6 },

});