import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
  TextInput,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';
import { PROFILES, EXPLORE_FILTERS } from '../data/profiles';
import { Profile } from '../types';

interface ExploreScreenProps {
  onSelectProfile?: (profile: Profile) => void;
}

const { width } = Dimensions.get('window');
const GRID_ITEM_WIDTH = (width - 48) / 2;
const GRID_ITEM_HEIGHT = GRID_ITEM_WIDTH * 1.35;

export const ExploreScreen: React.FC<ExploreScreenProps> = ({ onSelectProfile }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(EXPLORE_FILTERS);
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});

  const toggleFilter = (id: string) => {
    setFilters((prev) =>
      prev.map((f) => (f.id === id ? { ...f, active: !f.active } : f))
    );
  };

  const toggleLike = (id: string) => {
    setLikedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filter profiles dynamically based on search query & active filter chips
  const activeFilters = filters.filter((f) => f.active).map((f) => f.label.toLowerCase());

  const filteredProfiles = PROFILES.filter((p) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchTag = p.tags?.some((t) => t.toLowerCase().includes(q));
      const matchBio = p.bio?.toLowerCase().includes(q);
      const matchDept = p.department.toLowerCase().includes(q);
      const matchYear = p.academicYear.toLowerCase().includes(q);
      if (!matchName && !matchTag && !matchBio && !matchDept && !matchYear) return false;
    }
    if (activeFilters.length > 0) {
      const deptLower = p.department.toLowerCase();
      const yearLower = p.academicYear.toLowerCase();
      const tagsLower = p.tags?.map((t) => t.toLowerCase()) || [];
      const matched = activeFilters.some(
        (f) => deptLower.includes(f) || yearLower.includes(f) || tagsLower.some((t) => t.includes(f))
      );
      if (!matched) return false;
    }
    return true;
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Explore</Text>
          <Text style={styles.headerSub}>Discover AP Shah students</Text>
        </View>
        <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
          <Feather name="sliders" color="#C0C0C8" size={17} />
        </TouchableOpacity>
      </View>

      {/* Search Input Bar */}
      <View style={styles.searchBar}>
        <Feather name="search" color="#8E8E93" size={18} style={{ marginRight: 10 }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name, interests, or city..."
          placeholderTextColor="#8E8E93"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Feather name="x-circle" color="#8E8E93" size={16} />
          </TouchableOpacity>
        )}
      </View>

      {/* Horizontal Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterScroll}
      >
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.id}
            style={[styles.filterChip, filter.active && styles.filterChipActive]}
            onPress={() => toggleFilter(filter.id)}
            activeOpacity={0.8}
          >
            {filter.active && <Feather name="x" color="#FFFFFF" size={12} style={{ marginRight: 5 }} />}
            <Text style={[styles.filterText, filter.active && styles.filterTextActive]}>
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* 2-Column Profile Grid */}
      <FlatList
        data={filteredProfiles}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.gridContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isLiked = likedMap[item.id];
          return (
            <TouchableOpacity
              style={styles.cardContainer}
              onPress={() => onSelectProfile && onSelectProfile(item)}
              activeOpacity={0.9}
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />

              {/* Gradient Overlay */}
              <LinearGradient
                colors={['rgba(0,0,0,0.4)', 'transparent', 'rgba(0,0,0,0.85)']}
                locations={[0, 0.4, 1]}
                style={styles.gradientOverlay}
              />

              {/* Top dept badge */}
              <View style={styles.topBadgeRow}>
                <View style={styles.deptBadge}>
                  <Text style={styles.deptBadgeText} numberOfLines={1}>{item.department.split('(')[0].trim()}</Text>
                </View>
                {item.isVerified && (
                  <View style={styles.verifiedDot}>
                    <Ionicons name="checkmark-circle" color="#00D2FF" size={16} />
                  </View>
                )}
              </View>

              {/* Profile Name & Details */}
              <View style={styles.cardContent}>
                <Text style={styles.cardName} numberOfLines={1}>
                  {item.name}, {item.age}
                </Text>
                <View style={styles.yearRow}>
                  <Ionicons name="school" color="#FF3B7A" size={11} style={{ marginRight: 4 }} />
                  <Text style={styles.cardYear} numberOfLines={1}>{item.academicYear}</Text>
                </View>
              </View>

              {/* Floating Bottom Center Glass Heart Button */}
              <View style={styles.heartButtonWrapper}>
                <TouchableOpacity
                  style={[styles.heartCircleBtn, isLiked && styles.heartCircleBtnActive]}
                  onPress={() => toggleLike(item.id)}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={isLiked ? 'heart' : 'heart-outline'}
                    color={isLiked ? '#FF3B7A' : '#FFFFFF'}
                    size={18}
                  />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F12',
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  headerSub: {
    fontSize: 13,
    color: '#5E5E6A',
    fontWeight: '500',
    marginTop: 2,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#242428',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#303036',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161618',
    marginHorizontal: 20,
    height: 48,
    borderRadius: 24,
    paddingHorizontal: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#252530',
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
  },
  filterScroll: {
    paddingHorizontal: 20,
    gap: 8,
    paddingBottom: 16,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#242428',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#303036',
  },
  filterChipActive: {
    backgroundColor: '#FF3B7A',
    borderColor: '#FF3B7A',
  },
  filterText: {
    color: '#5E5E6A',
    fontSize: 13,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  gridContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  cardContainer: {
    width: GRID_ITEM_WIDTH,
    height: GRID_ITEM_HEIGHT,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#1A1A1E',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#26262C',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  topBadgeRow: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  deptBadge: {
    backgroundColor: 'rgba(20, 20, 25, 0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    maxWidth: '75%',
  },
  deptBadgeText: {
    color: '#E0E0E8',
    fontSize: 10,
    fontWeight: '700',
  },
  verifiedDot: {
    backgroundColor: 'rgba(20, 20, 25, 0.7)',
    borderRadius: 10,
    padding: 2,
  },
  cardContent: {
    position: 'absolute',
    bottom: 52,
    left: 12,
    right: 12,
  },
  cardName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    lineHeight: 22,
    letterSpacing: -0.3,
  },
  yearRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  cardYear: {
    color: '#FF3B7A',
    fontSize: 10,
    fontWeight: '700',
  },
  heartButtonWrapper: {
    position: 'absolute',
    bottom: 14,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  heartCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(30, 30, 36, 0.65)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  heartCircleBtnActive: {
    backgroundColor: 'rgba(255, 59, 122, 0.3)',
    borderColor: 'rgba(255, 59, 122, 0.6)',
  },
});
