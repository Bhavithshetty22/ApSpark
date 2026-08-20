import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Switch,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { FilterOptions } from '../types';
import { DEPARTMENTS, ACADEMIC_YEARS } from '../data/profiles';

interface FilterModalProps {
  visible: boolean;
  filters: FilterOptions;
  onClose: () => void;
  onApply: (filters: FilterOptions) => void;
}

export const FilterModal: React.FC<FilterModalProps> = ({
  visible,
  filters: initialFilters,
  onClose,
  onApply,
}) => {
  const [filters, setFilters] = useState<FilterOptions>(initialFilters);

  const lookingForOptions = ['Dating', 'Campus Friends', 'Study Partners', 'Casual'];

  const handleApply = () => {
    onApply(filters);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <SafeAreaView style={styles.sheetContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Campus Match Settings</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.7}>
              <Feather name="x" color="#FFFFFF" size={20} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
            {/* Choose Department */}
            <Text style={styles.sectionTitle}>🎓 Choose Department</Text>
            <View style={styles.chipRow}>
              {DEPARTMENTS.map((dept) => (
                <TouchableOpacity
                  key={dept}
                  style={[
                    styles.chip,
                    filters.department === dept && styles.chipActive,
                  ]}
                  onPress={() => setFilters({ ...filters, department: dept })}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.chipText,
                      filters.department === dept && styles.chipTextActive,
                    ]}
                  >
                    {dept}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Choose Academic Year */}
            <Text style={styles.sectionTitle}>📚 Choose Academic Year</Text>
            <View style={styles.chipRow}>
              {ACADEMIC_YEARS.map((yr) => (
                <TouchableOpacity
                  key={yr}
                  style={[
                    styles.chip,
                    filters.academicYear === yr && styles.chipActive,
                  ]}
                  onPress={() => setFilters({ ...filters, academicYear: yr })}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.chipText,
                      filters.academicYear === yr && styles.chipTextActive,
                    ]}
                  >
                    {yr}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Looking For */}
            <Text style={styles.sectionTitle}>I'm Looking For</Text>
            <View style={styles.chipRow}>
              {lookingForOptions.map((opt) => (
                <TouchableOpacity
                  key={opt}
                  style={[
                    styles.chip,
                    filters.lookingFor === opt && styles.chipActive,
                  ]}
                  onPress={() => setFilters({ ...filters, lookingFor: opt })}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.chipText,
                      filters.lookingFor === opt && styles.chipTextActive,
                    ]}
                  >
                    {opt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Verified Students Toggle */}
            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.toggleTitle}>Verified Students Only</Text>
                <Text style={styles.settingSub}>Only show verified AP Shah campus profiles</Text>
              </View>
              <Switch
                value={filters.verifiedOnly}
                onValueChange={(val) => setFilters({ ...filters, verifiedOnly: val })}
                trackColor={{ false: '#26262B', true: '#FF3B7A' }}
                thumbColor="#FFFFFF"
              />
            </View>

            {/* On Campus / Live Status Toggle */}
            <View style={styles.toggleRow}>
              <View>
                <Text style={styles.toggleTitle}>Currently On Campus</Text>
                <Text style={styles.settingSub}>Show students currently active on campus</Text>
              </View>
              <Switch
                value={filters.liveOnly}
                onValueChange={(val) => setFilters({ ...filters, liveOnly: val })}
                trackColor={{ false: '#26262B', true: '#4ADE80' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </ScrollView>

          {/* Bottom Action Button */}
          <View style={styles.footer}>
            <TouchableOpacity style={styles.applyBtn} onPress={handleApply} activeOpacity={0.85}>
              <Text style={styles.applyText}>Apply College Filters</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    justifyContent: 'flex-end',
  },
  sheetContainer: {
    backgroundColor: '#161619',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    maxHeight: '88%',
    borderWidth: 1,
    borderColor: '#26262C',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#222228',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#26262B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 10,
    marginTop: 6,
  },
  settingSub: {
    fontSize: 13,
    color: '#8E8E93',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: '#242428',
    borderWidth: 1,
    borderColor: '#303036',
  },
  chipActive: {
    backgroundColor: '#FF3B7A',
    borderColor: '#FF3B7A',
  },
  chipText: {
    color: '#8E8E93',
    fontSize: 12,
    fontWeight: '600',
  },
  chipTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  toggleTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#222228',
  },
  applyBtn: {
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FF3B7A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  applyText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
