import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const SECTIONS = [
  {
    title: 'PROFILE',
    items: [
      { label: 'Active Status', value: 'On', dotColor: '#2DD4BF' },
      { label: 'Username', value: 'm.me/johndoe', dotColor: '#3B82F6' },
    ],
  },
  {
    title: 'PREFERENCES',
    items: [
      { label: 'Notifications & Sounds', value: 'On', dotColor: '#EF4444' },
      { label: 'Dark Mode', value: 'System', dotColor: '#111827' },
      { label: 'Data Saver', value: 'Off', dotColor: '#22C55E' },
    ],
  },
  {
    title: 'ACCOUNT & LEGAL',
    items: [
      { label: 'Account Settings', value: '', dotColor: '#9CA3AF' },
      { label: 'Report Technical Problem', value: '', dotColor: '#F97316' },
      { label: 'Legal & Policies', value: '', dotColor: '#9CA3AF' },
    ],
  },
];

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>

        {/* Profile Avatar + Name */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>JM</Text>
          </View>
          <Text style={styles.profileName}>Jason Magsino</Text>
          <Text style={styles.editProfile}>Edit Profile</Text>
        </View>

        {/* Settings Sections */}
        {SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.card}>
              {section.items.map((item, index) => (
                <View key={item.label}>
                  <TouchableOpacity style={styles.row} activeOpacity={0.7}>
                    <View style={[styles.dot, { backgroundColor: item.dotColor }]} />
                    <Text style={styles.rowLabel}>{item.label}</Text>
                    <View style={styles.rowRight}>
                      {item.value ? (
                        <Text style={styles.rowValue}>{item.value}</Text>
                      ) : null}
                      <Ionicons name="chevron-forward" size={16} color="#9CA3AF" />
                    </View>
                  </TouchableOpacity>
                  {index < section.items.length - 1 && (
                    <View style={styles.divider} />
                  )}
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Back to Chats */}
      <TouchableOpacity
        style={styles.backToChats}
        onPress={() => router.push('/home/chats')}
        activeOpacity={0.7}
      >
        <Ionicons name="return-down-back-outline" size={20} color="#2563EB" />
        <Text style={styles.backToChatsText}>Back to Chats</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scroll: {
    paddingBottom: 80,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: 28,
    backgroundColor: '#ffffff',
    marginBottom: 8,
  },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
  },
  profileName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 4,
  },
  editProfile: {
    fontSize: 14,
    color: '#6B7280',
  },
  section: {
    marginBottom: 8,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginTop: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  dot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 14,
  },
  rowLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rowValue: {
    fontSize: 14,
    color: '#9CA3AF',
    marginRight: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F3F4F6',
    marginLeft: 62,
  },
  backToChats: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 4,
  },
  backToChatsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2563EB',
  },
});

