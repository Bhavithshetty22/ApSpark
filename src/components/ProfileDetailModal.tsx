import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Image,
  ScrollView,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';
import { Profile } from '../types';

interface ProfileDetailModalProps {
  visible: boolean;
  profile: Profile | null;
  onClose: () => void;
  onLike: (profile: Profile) => void;
  onReject: (profile: Profile) => void;
}

const { width } = Dimensions.get('window');

export const ProfileDetailModal: React.FC<ProfileDetailModalProps> = ({
  visible,
  profile,
  onClose,
  onLike,
  onReject,
}) => {
  if (!profile) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.container}>
        <SafeAreaView style={styles.safeArea}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
            {/* Header Image */}
            <View style={styles.imageContainer}>
              <Image source={{ uri: profile.image }} style={styles.image} resizeMode="cover" />
              <LinearGradient
                colors={['rgba(0,0,0,0.5)', 'transparent', 'rgba(15,15,18,0.95)']}
                locations={[0, 0.4, 1]}
                style={styles.gradient}
              />
              <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.8}>
                <Feather name="chevron-down" color="#FFFFFF" size={24} />
              </TouchableOpacity>
            </View>

            {/* Profile Info */}
            <View style={styles.body}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>
                  {profile.name}, {profile.age}
                </Text>
                {profile.isVerified && (
                  <Ionicons name="checkmark-circle" color="#00D2FF" size={22} style={{ marginLeft: 8 }} />
                )}
              </View>

              {profile.occupation && (
                <View style={styles.infoLine}>
                  <Feather name="briefcase" color="#8E8E93" size={16} style={{ marginRight: 8 }} />
                  <Text style={styles.infoText}>{profile.occupation}</Text>
                </View>
              )}

              {profile.location && (
                <View style={styles.infoLine}>
                  <Feather name="map-pin" color="#8E8E93" size={16} style={{ marginRight: 8 }} />
                  <Text style={styles.infoText}>
                    {profile.location} ({profile.distance || '2 miles away'})
                  </Text>
                </View>
              )}

              {/* Bio */}
              {profile.bio && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>About</Text>
                  <Text style={styles.bioText}>{profile.bio}</Text>
                </View>
              )}

              {/* Tag Chips */}
              {profile.tags && profile.tags.length > 0 && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Interests</Text>
                  <View style={styles.tagRow}>
                    {profile.tags.map((t) => (
                      <View key={t} style={styles.tagPill}>
                        <Text style={styles.tagText}>{t}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              {/* Lifestyle Attributes */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Basics</Text>
                <View style={styles.basicsRow}>
                  {profile.height && (
                    <View style={styles.basicChip}>
                      <Feather name="user" color="#8E8E93" size={14} style={{ marginRight: 6 }} />
                      <Text style={styles.basicText}>{profile.height}</Text>
                    </View>
                  )}
                  {profile.drinking && (
                    <View style={styles.basicChip}>
                      <Ionicons name="wine-outline" color="#8E8E93" size={14} style={{ marginRight: 6 }} />
                      <Text style={styles.basicText}>{profile.drinking}</Text>
                    </View>
                  )}
                  {profile.smoking && (
                    <View style={styles.basicChip}>
                      <Feather name="slash" color="#8E8E93" size={14} style={{ marginRight: 6 }} />
                      <Text style={styles.basicText}>{profile.smoking}</Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Secondary Photo */}
              {profile.secondaryImage && (
                <View style={styles.galleryContainer}>
                  <Image source={{ uri: profile.secondaryImage }} style={styles.galleryImage} />
                </View>
              )}
            </View>
          </ScrollView>

          {/* Action Row */}
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.rejectBtn}
              onPress={() => {
                onReject(profile);
                onClose();
              }}
              activeOpacity={0.8}
            >
              <Feather name="x" color="#C0C0C8" size={24} />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.likeBtn}
              onPress={() => {
                onLike(profile);
                onClose();
              }}
              activeOpacity={0.8}
            >
              <Ionicons name="heart" color="#FFFFFF" size={28} />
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
    backgroundColor: '#121214',
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    paddingBottom: 100,
  },
  imageContainer: {
    width: '100%',
    height: 420,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  closeBtn: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(30, 30, 34, 0.7)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  body: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '800',
  },
  infoLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  infoText: {
    color: '#C0C0C8',
    fontSize: 14,
    fontWeight: '500',
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  bioText: {
    color: '#C0C0C8',
    fontSize: 15,
    lineHeight: 22,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: '#242428',
    borderWidth: 1,
    borderColor: '#303036',
  },
  tagText: {
    color: '#E0E0E8',
    fontSize: 13,
    fontWeight: '600',
  },
  basicsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  basicChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#242428',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#303036',
  },
  basicText: {
    color: '#8E8E93',
    fontSize: 13,
  },
  galleryContainer: {
    marginTop: 24,
    borderRadius: 24,
    overflow: 'hidden',
    height: 280,
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  actionRow: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  rejectBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#26262B',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#383840',
  },
  likeBtn: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#FF3B7A',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FF3B7A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
});
