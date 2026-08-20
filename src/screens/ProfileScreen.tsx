import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Switch,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';
import { UserProfile } from '../types';

interface ProfileScreenProps {
  onOpenDiscoverySettings?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ onOpenDiscoverySettings }) => {
  const [user, setUser] = useState<UserProfile>({
    name: 'Alex Vance',
    age: 21,
    department: 'Computer Science (CS)',
    academicYear: '4th Year (BE)',
    bio: 'CS final year student & UI design enthusiast. Always down for hackathons and college fests.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    occupation: 'CS Student & UI Designer',
    location: 'AP Shah Institute of Technology',
    isGold: false,
    completionPercentage: 85,
  });

  const [notifications, setNotifications] = useState(true);
  const [incognitoMode, setIncognitoMode] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
      {/* Header Title */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Profile</Text>
            <Text style={styles.headerSub}>Your campus identity</Text>
          </View>
          <TouchableOpacity style={styles.editBtn} activeOpacity={0.8}>
            <Feather name="edit-3" color="#FFFFFF" size={17} />
          </TouchableOpacity>
        </View>

        {/* User Card */}
        <View style={styles.userCard}>
          <View style={styles.avatarWrapper}>
            <Image source={{ uri: user.image }} style={styles.avatar} />
            <View style={styles.verifiedBadge}>
              <Ionicons name="checkmark-circle" color="#00D2FF" size={20} />
            </View>
          </View>

          <Text style={styles.userName}>
            {user.name}, {user.age}
          </Text>
          <Text style={styles.userSub}>{user.occupation}</Text>

          {/* College Department & Year Badges */}
          <View style={styles.collegeBadgeRow}>
            <View style={styles.collegeBadge}>
              <Ionicons name="school" color="#FF3B7A" size={12} style={{ marginRight: 5 }} />
              <Text style={styles.collegeBadgeText}>{user.department.split('(')[0].trim()}</Text>
            </View>
            <View style={[styles.collegeBadge, { marginLeft: 8, backgroundColor: '#1A2436', borderColor: '#253352' }]}>
              <Ionicons name="calendar-outline" color="#00D2FF" size={12} style={{ marginRight: 5 }} />
              <Text style={[styles.collegeBadgeText, { color: '#00D2FF' }]}>{user.academicYear}</Text>
            </View>
          </View>

          <Text style={styles.userLocation}>
            <Ionicons name="location-outline" color="#8E8E93" size={12} /> {user.location}
          </Text>

          {/* Completion Progress Bar */}
          <View style={styles.completionContainer}>
            <View style={styles.completionHeader}>
              <Text style={styles.completionTitle}>Profile Strength</Text>
              <Text style={styles.completionPercent}>{user.completionPercentage}%</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${user.completionPercentage}%` }]} />
            </View>
          </View>
        </View>

        {/* Gold Upgrade Incentive Banner */}
        <TouchableOpacity style={styles.goldBanner} activeOpacity={0.85}>
          <LinearGradient
            colors={['#2E2010', '#1C1924', '#2A1810']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.goldGradient}
          />
          <View style={styles.goldRow}>
            <View style={styles.goldIconBox}>
              <Ionicons name="sparkles" color="#FFBD14" size={24} />
            </View>
            <View style={styles.goldTextCol}>
              <Text style={styles.goldTitle}>Upgrade to Gold</Text>
              <Text style={styles.goldSub}>See who liked you & get unlimited swipes</Text>
            </View>
            <View style={styles.goldActionBtn}>
              <Text style={styles.goldBtnText}>GET</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Account Settings Menu */}
        <Text style={styles.sectionTitle}>Account Settings</Text>

        <TouchableOpacity
          style={styles.menuItem}
          onPress={onOpenDiscoverySettings}
          activeOpacity={0.7}
        >
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: '#2B2438' }]}>
              <Feather name="sliders" color="#A855F7" size={18} />
            </View>
            <Text style={styles.menuText}>Discovery Preferences</Text>
          </View>
          <Feather name="chevron-right" color="#8E8E93" size={20} />
        </TouchableOpacity>

        <View style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: '#382228' }]}>
              <Ionicons name="notifications-outline" color="#FF3B7A" size={18} />
            </View>
            <Text style={styles.menuText}>Push Notifications</Text>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: '#26262B', true: '#FF3B7A' }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={styles.menuItem}>
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: '#1A2838' }]}>
              <Ionicons name="eye-off-outline" color="#00D2FF" size={18} />
            </View>
            <Text style={styles.menuText}>Incognito Mode</Text>
          </View>
          <Switch
            value={incognitoMode}
            onValueChange={setIncognitoMode}
            trackColor={{ false: '#26262B', true: '#00D2FF' }}
            thumbColor="#FFFFFF"
          />
        </View>

        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: '#242C24' }]}>
              <Ionicons name="shield-checkmark-outline" color="#4ADE80" size={18} />
            </View>
            <Text style={styles.menuText}>Safety Center & Verification</Text>
          </View>
          <Feather name="chevron-right" color="#8E8E93" size={20} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
          <View style={styles.menuLeft}>
            <View style={[styles.iconBox, { backgroundColor: '#28282D' }]}>
              <Feather name="help-circle" color="#8E8E93" size={18} />
            </View>
            <Text style={styles.menuText}>Help & Support</Text>
          </View>
          <Feather name="chevron-right" color="#8E8E93" size={20} />
        </TouchableOpacity>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.8}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F12',
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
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
  editBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#242428',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#303036',
  },
  userCard: {
    backgroundColor: '#161618',
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#222228',
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 12,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
  },
  verifiedBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#121214',
    borderRadius: 12,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 2,
  },
  userSub: {
    color: '#8E8E93',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  collegeBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  collegeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#261A20',
    borderWidth: 1,
    borderColor: '#3E2030',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  collegeBadgeText: {
    color: '#FF3B7A',
    fontSize: 11,
    fontWeight: '700',
  },
  userLocation: {
    color: '#8E8E93',
    fontSize: 13,
    marginBottom: 16,
  },
  completionContainer: {
    width: '100%',
  },
  completionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  completionTitle: {
    color: '#C0C0C8',
    fontSize: 12,
    fontWeight: '600',
  },
  completionPercent: {
    color: '#FF3B7A',
    fontSize: 12,
    fontWeight: '700',
  },
  progressTrack: {
    width: '100%',
    height: 6,
    borderRadius: 3,
    backgroundColor: '#26262C',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF3B7A',
    borderRadius: 3,
  },
  goldBanner: {
    borderRadius: 22,
    overflow: 'hidden',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#4A3B18',
  },
  goldGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  goldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  goldIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 189, 20, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  goldTextCol: {
    flex: 1,
    marginLeft: 0,
  },
  goldTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  goldSub: {
    color: '#8E8E93',
    fontSize: 12,
    marginTop: 2,
  },
  goldActionBtn: {
    backgroundColor: '#FFBD14',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
  },
  goldBtnText: {
    color: '#0F0F12',
    fontSize: 12,
    fontWeight: '900',
  },
  sectionTitle: {
    color: '#5E5E6A',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 12,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#161618',
    paddingHorizontal: 16,
    paddingVertical: 15,
    borderRadius: 18,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#222228',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  menuText: {
    color: '#E0E0E8',
    fontSize: 15,
    fontWeight: '600',
  },
  logoutBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    marginTop: 10,
  },
  logoutText: {
    color: '#FF3B7A',
    fontSize: 15,
    fontWeight: '700',
  },
});
