import React from 'react';
import { View, TouchableOpacity, StyleSheet, Dimensions, Platform } from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { TabType } from '../types';

interface FloatingTabBarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const { width } = Dimensions.get('window');
const TAB_BAR_WIDTH = Math.min(width - 40, 340);

const TAB_CONFIGS: { id: TabType; icon: string; activeIcon: string; lib: 'Ionicons' | 'Feather' }[] = [
  { id: 'home', icon: 'home-outline', activeIcon: 'home', lib: 'Ionicons' },
  { id: 'explore', icon: 'compass-outline', activeIcon: 'compass', lib: 'Ionicons' },
  { id: 'likes', icon: 'heart-outline', activeIcon: 'heart', lib: 'Ionicons' },
  { id: 'chat', icon: 'chatbubble-ellipses-outline', activeIcon: 'chatbubble-ellipses', lib: 'Ionicons' },
  { id: 'profile', icon: 'person-outline', activeIcon: 'person', lib: 'Ionicons' },
];

export const FloatingTabBar: React.FC<FloatingTabBarProps> = ({ activeTab, onTabChange }) => {
  return (
    <View style={styles.outerContainer}>
      {/* Glow beneath the bar */}
      <View style={styles.glowLayer} />

      <View style={styles.barContainer}>
        {TAB_CONFIGS.map(({ id, icon, activeIcon }) => {
          const isActive = activeTab === id;
          const isLikes = id === 'likes';

          return (
            <TouchableOpacity
              key={id}
              style={styles.tabSlot}
              onPress={() => onTabChange(id)}
              activeOpacity={0.75}
            >
              {isActive ? (
                <LinearGradient
                  colors={isLikes ? ['#FF3B7A', '#FF6B8A'] : ['#FFFFFF', '#F0F0F0']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.activeTabPill}
                >
                  <Ionicons
                    name={activeIcon as any}
                    size={20}
                    color={isLikes ? '#FFFFFF' : '#0F0F12'}
                  />
                </LinearGradient>
              ) : (
                <View style={styles.inactiveTab}>
                  <Ionicons name={icon as any} size={20} color="#5E5E6A" />
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 28 : 20,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 100,
  },
  glowLayer: {
    position: 'absolute',
    bottom: 6,
    width: TAB_BAR_WIDTH * 0.7,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 59, 122, 0.15)',
    // blur simulation via shadow
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  barContainer: {
    width: TAB_BAR_WIDTH,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(20, 20, 24, 0.97)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.09)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.6,
    shadowRadius: 24,
    elevation: 14,
  },
  tabSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  activeTabPill: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 10,
    elevation: 6,
  },
  inactiveTab: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
