import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';

interface HeaderProps {
  activeSegment?: 'foryou' | 'nearby';
  onSegmentChange?: (segment: 'foryou' | 'nearby') => void;
  onOpenFilter?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSegment = 'foryou',
  onSegmentChange,
  onOpenFilter,
}) => {
  const [selected, setSelected] = useState<'foryou' | 'nearby'>(activeSegment);

  const handleSelect = (seg: 'foryou' | 'nearby') => {
    setSelected(seg);
    if (onSegmentChange) onSegmentChange(seg);
  };

  return (
    <View style={styles.container}>
      {/* Logo / Menu */}
      <TouchableOpacity style={styles.iconButton} activeOpacity={0.7}>
        <LinearGradient
          colors={['#FF3B7A', '#FF6B8A']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.iconBtnGradient}
        >
          <Ionicons name="flame" color="#FFFFFF" size={18} />
        </LinearGradient>
      </TouchableOpacity>

      {/* Center Segmented Control */}
      <View style={styles.segmentContainer}>
        <TouchableOpacity
          style={styles.segmentBtn}
          onPress={() => handleSelect('foryou')}
          activeOpacity={0.8}
        >
          {selected === 'foryou' ? (
            <LinearGradient
              colors={['#FF3B7A', '#D4246B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.activeSegmentBg}
            >
              <Ionicons name="sparkles" size={13} color="#FFFFFF" style={{ marginRight: 5 }} />
              <Text style={styles.activeSegmentText}>For You</Text>
            </LinearGradient>
          ) : (
            <View style={styles.inactiveSegmentBg}>
              <Ionicons name="sparkles-outline" size={13} color="#5E5E6A" style={{ marginRight: 5 }} />
              <Text style={styles.inactiveSegmentText}>For You</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.segmentBtn}
          onPress={() => handleSelect('nearby')}
          activeOpacity={0.8}
        >
          {selected === 'nearby' ? (
            <LinearGradient
              colors={['#FF3B7A', '#D4246B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.activeSegmentBg}
            >
              <Ionicons name="location" size={13} color="#FFFFFF" style={{ marginRight: 5 }} />
              <Text style={styles.activeSegmentText}>On Campus</Text>
            </LinearGradient>
          ) : (
            <View style={styles.inactiveSegmentBg}>
              <Ionicons name="location-outline" size={13} color="#5E5E6A" style={{ marginRight: 5 }} />
              <Text style={styles.inactiveSegmentText}>On Campus</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Filter Button */}
      <TouchableOpacity style={styles.iconButton} onPress={onOpenFilter} activeOpacity={0.7}>
        <View style={styles.iconBtnDark}>
          <Feather name="sliders" color="#C0C0C8" size={17} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 14,
    width: '100%',
    zIndex: 10,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
  },
  iconBtnGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBtnDark: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#242428',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#303036',
  },
  segmentContainer: {
    flexDirection: 'row',
    backgroundColor: '#1C1C20',
    borderRadius: 28,
    padding: 4,
    borderWidth: 1,
    borderColor: '#2C2C32',
  },
  segmentBtn: {
    borderRadius: 22,
    overflow: 'hidden',
  },
  activeSegmentBg: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 22,
  },
  inactiveSegmentBg: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  activeSegmentText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  inactiveSegmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#5E5E6A',
  },
});
