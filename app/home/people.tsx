import { useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PEOPLE = [
  { id: '1', name: 'Doc Calvin Placio', specialization: 'Cardiologist', active: true },
  { id: '2', name: 'Doc Harrold Chaps', specialization: 'Pediatrician', active: true },
  { id: '3', name: 'Doc Oliver', specialization: 'General Physician', active: true },
  { id: '4', name: 'Dr. Maria Santos', specialization: 'Dermatologist', active: true },
  { id: '5', name: 'Dr. Arnel Mendoza', specialization: 'Neurologist', active: true },
];

export default function PeopleScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPeople = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return PEOPLE;

    return PEOPLE.filter((person) => {
      return (
        person.name.toLowerCase().includes(query) ||
        person.specialization.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchWrapper}>
        <Ionicons name="search-outline" size={18} color="#9CA3AF" style={styles.searchIcon} />
        <TextInput
          placeholder="Search people or specialization"
          placeholderTextColor="#9CA3AF"
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Active Now Label */}
      <Text style={styles.sectionLabel}>ACTIVE NOW ({filteredPeople.length})</Text>

      <FlatList
        data={filteredPeople}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={<Text style={styles.emptyText}>Walang nahanap na tao.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.personItem} activeOpacity={0.7}>
            {/* Avatar with active dot */}
            <View style={styles.avatarWrapper}>
              <View style={styles.avatar} />
              {item.active && <View style={styles.activeDot} />}
            </View>

            {/* Name + Specialization */}
            <View style={styles.personInfo}>
              <Text style={styles.personName}>{item.name}</Text>
              <Text style={styles.personSpec}>{item.specialization}</Text>
            </View>

            {/* Chat bubble icon */}
            <TouchableOpacity>
              <Ionicons name="chatbubble-ellipses-outline" size={26} color="#2563EB" />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingTop: 14,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 50,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1a1a1a',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9CA3AF',
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  separator: {
    height: 1,
    backgroundColor: '#F3F4F6',
  },
  personItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#D1D5DB',
  },
  activeDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  personInfo: {
    flex: 1,
  },
  personName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 3,
  },
  personSpec: {
    fontSize: 14,
    color: '#6B7280',
  },
  emptyText: {
    textAlign: 'center',
    color: '#9CA3AF',
    marginTop: 24,
    fontSize: 14,
  },
});

