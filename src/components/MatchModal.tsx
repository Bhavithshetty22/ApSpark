import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Image,
  TextInput,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';
import { Profile } from '../types';

interface MatchModalProps {
  visible: boolean;
  profile: Profile | null;
  onClose: () => void;
  onSendMessage: (profile: Profile, messageText: string) => void;
}

const { width } = Dimensions.get('window');

export const MatchModal: React.FC<MatchModalProps> = ({
  visible,
  profile,
  onClose,
  onSendMessage,
}) => {
  const [message, setMessage] = useState('');

  if (!profile) return null;

  const userAvatar =
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80';

  const handleSend = () => {
    onSendMessage(profile, message || 'Hey there! 👋');
    setMessage('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.container}>
        {/* Background gradient */}
        <LinearGradient
          colors={['#0A0A0E', '#1E0A14', '#0A0A0E']}
          locations={[0, 0.5, 1]}
          style={StyleSheet.absoluteFillObject}
        />

        {/* Radial glow behind avatars */}
        <View style={styles.glowCircle} />

        <SafeAreaView style={styles.safeArea}>
          {/* Close */}
          <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.7}>
            <Feather name="x" color="#8E8E93" size={22} />
          </TouchableOpacity>

          <View style={styles.content}>
            {/* Match badge */}
            <View style={styles.matchBadge}>
              <Ionicons name="heart" color="#FF3B7A" size={14} style={{ marginRight: 6 }} />
              <Text style={styles.matchBadgeText}>IT'S A MATCH!</Text>
              <Ionicons name="heart" color="#FF3B7A" size={14} style={{ marginLeft: 6 }} />
            </View>

            {/* Headline */}
            <Text style={styles.matchTitle}>You Connected!</Text>
            <Text style={styles.matchSub}>
              You and <Text style={styles.highlightName}>{profile.name}</Text> both liked each other 🎉
            </Text>

            {/* Overlapping Avatars */}
            <View style={styles.avatarRow}>
              {/* User avatar */}
              <View style={[styles.avatarRing, styles.leftRing]}>
                <Image source={{ uri: userAvatar }} style={styles.avatar} />
                <LinearGradient
                  colors={['#FF3B7A', '#FF6B8A']}
                  style={styles.ringGradient}
                />
              </View>

              {/* Heart badge center */}
              <View style={styles.heartBadge}>
                <LinearGradient colors={['#FF3B7A', '#D4246B']} style={styles.heartGradient}>
                  <Ionicons name="heart" color="#FFFFFF" size={22} />
                </LinearGradient>
              </View>

              {/* Match avatar */}
              <View style={[styles.avatarRing, styles.rightRing]}>
                <Image source={{ uri: profile.image }} style={styles.avatar} />
                <LinearGradient
                  colors={['#FF3B7A', '#FF6B8A']}
                  style={styles.ringGradient}
                />
              </View>
            </View>

            {/* Dept info */}
            <View style={styles.deptRow}>
              <View style={styles.deptPill}>
                <Ionicons name="school" color="#FF3B7A" size={12} style={{ marginRight: 4 }} />
                <Text style={styles.deptPillText}>{profile.department.split('(')[0].trim()} • {profile.academicYear}</Text>
              </View>
            </View>

            {/* Message input */}
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder={`Say hi to ${profile.name}...`}
                placeholderTextColor="#4A4A54"
                value={message}
                onChangeText={setMessage}
              />
              <TouchableOpacity style={styles.sendBtn} onPress={handleSend} activeOpacity={0.85}>
                <LinearGradient colors={['#FF3B7A', '#D4246B']} style={styles.sendGradient}>
                  <Feather name="send" color="#FFFFFF" size={17} />
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.keepSwipingBtn} onPress={onClose} activeOpacity={0.8}>
              <Text style={styles.keepSwipingText}>Keep Swiping</Text>
              <Ionicons name="chevron-forward" color="#4A4A54" size={16} style={{ marginLeft: 4 }} />
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  glowCircle: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(255, 59, 122, 0.08)',
    alignSelf: 'center',
    top: '30%',
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 80,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E1E24',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#2C2C34',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 20,
  },
  matchBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 59, 122, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 122, 0.3)',
    marginBottom: 16,
  },
  matchBadgeText: {
    color: '#FF3B7A',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1.5,
  },
  matchTitle: {
    fontSize: 38,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1,
    marginBottom: 8,
    textAlign: 'center',
  },
  matchSub: {
    fontSize: 15,
    color: '#6E6E78',
    textAlign: 'center',
    marginBottom: 36,
    lineHeight: 22,
  },
  highlightName: {
    color: '#C0C0C8',
    fontWeight: '700',
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    position: 'relative',
    width: 260,
    height: 140,
  },
  avatarRing: {
    width: 118,
    height: 118,
    borderRadius: 59,
    overflow: 'hidden',
    position: 'absolute',
    borderWidth: 3,
    borderColor: '#FF3B7A',
  },
  leftRing: {
    left: 10,
    zIndex: 2,
    shadowColor: '#FF3B7A',
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
  rightRing: {
    right: 10,
    zIndex: 1,
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  ringGradient: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  heartBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    position: 'absolute',
    zIndex: 3,
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.7,
    shadowRadius: 14,
    elevation: 10,
  },
  heartGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deptRow: {
    marginBottom: 28,
  },
  deptPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1A1C',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#3A2630',
  },
  deptPillText: {
    color: '#8E8E93',
    fontSize: 12,
    fontWeight: '600',
  },
  inputContainer: {
    width: '100%',
    height: 56,
    borderRadius: 28,
    backgroundColor: '#161618',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 22,
    paddingRight: 6,
    borderWidth: 1,
    borderColor: '#2C2C34',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
  },
  sendGradient: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keepSwipingBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 28,
  },
  keepSwipingText: {
    color: '#3A3A44',
    fontSize: 15,
    fontWeight: '600',
  },
});
