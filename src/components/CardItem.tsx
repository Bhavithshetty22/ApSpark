import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';
import { Profile } from '../types';

interface CardItemProps {
  profile: Profile;
  onExpand?: () => void;
  onBookmark?: () => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.min(width - 40, 360);
const CARD_HEIGHT = CARD_WIDTH * 1.4;

export const CardItem: React.FC<CardItemProps> = ({ profile, onExpand, onBookmark }) => {
  return (
    <View style={styles.cardOuterContainer}>
      <ScrollView
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Main Hero Photo Card View */}
        <View style={styles.heroSection}>
          <Image source={{ uri: profile.image }} style={styles.cardImage} resizeMode="cover" />

          {/* Top Gradient Overlay */}
          <LinearGradient
            colors={['rgba(0,0,0,0.5)', 'transparent']}
            style={styles.topGradient}
          />

          {/* Bottom Gradient Overlay */}
          <LinearGradient
            colors={['transparent', 'rgba(15,15,18,0.7)', 'rgba(15,15,18,0.95)']}
            locations={[0, 0.6, 1]}
            style={styles.bottomGradient}
          />

          {/* Top Controls Overlay */}
          <View style={styles.topControls}>
            {/* Department Badge */}
            <View style={styles.deptBadge}>
              <Text style={styles.deptBadgeText}>{profile.department}</Text>
            </View>

            <TouchableOpacity style={styles.glassCircleBtn} onPress={onBookmark} activeOpacity={0.7}>
              <Feather name="bookmark" color="#FFFFFF" size={18} />
            </TouchableOpacity>
          </View>

          {/* Hero Card Info */}
          <View style={styles.infoOverlay}>
            <View style={styles.nameRow}>
              <Text style={styles.nameText}>
                {profile.name}, {profile.age}
              </Text>
              {profile.isVerified && (
                <View style={styles.badgeIcon}>
                  <Ionicons name="checkmark-circle" color="#00D2FF" size={20} />
                </View>
              )}
            </View>

            {/* Academic Year Tag */}
            <View style={styles.yearTagRow}>
              <View style={styles.yearPill}>
                <Ionicons name="school" color="#FF3B7A" size={12} style={{ marginRight: 4 }} />
                <Text style={styles.yearText}>{profile.academicYear}</Text>
              </View>
              {profile.campus && (
                <Text style={styles.campusText} numberOfLines={1}>{profile.campus}</Text>
              )}
            </View>

            <View style={styles.bottomRow}>
              {profile.isLive ? (
                <View style={styles.realtimeBadge}>
                  <View style={styles.greenDot} />
                  <Text style={styles.realtimeText}>On Campus</Text>
                </View>
              ) : (
                <View style={{ flex: 1 }} />
              )}

              <View style={styles.scrollHintBtn}>
                <Feather name="chevron-down" color="#FFFFFF" size={18} />
              </View>
            </View>
          </View>
        </View>

        {/* Scrollable Extended Profile Content Below Hero Photo */}
        <View style={styles.extendedBody}>
          {/* Department & Academic Year Card */}
          <View style={styles.collegeDetailBox}>
            <View style={styles.collegeDetailRow}>
              <Ionicons name="school-outline" color="#FF3B7A" size={18} style={{ marginRight: 10 }} />
              <View>
                <Text style={styles.collegeDeptTitle}>{profile.department}</Text>
                <Text style={styles.collegeYearSub}>{profile.academicYear} • AP Shah Institute</Text>
              </View>
            </View>
          </View>

          {/* Occupation & Distance */}
          {profile.occupation && (
            <View style={styles.metaRow}>
              <Feather name="briefcase" color="#8E8E93" size={15} style={{ marginRight: 8 }} />
              <Text style={styles.metaText}>{profile.occupation}</Text>
            </View>
          )}

          {profile.location && (
            <View style={styles.metaRow}>
              <Feather name="map-pin" color="#8E8E93" size={15} style={{ marginRight: 8 }} />
              <Text style={styles.metaText}>
                {profile.location} ({profile.distance || 'On Campus'})
              </Text>
            </View>
          )}

          {/* Bio */}
          {profile.bio && (
            <View style={styles.cardSection}>
              <Text style={styles.sectionTitle}>About</Text>
              <Text style={styles.bioText}>{profile.bio}</Text>
            </View>
          )}

          {/* Interest Tag Chips */}
          {profile.tags && profile.tags.length > 0 && (
            <View style={styles.cardSection}>
              <Text style={styles.sectionTitle}>Interests & Tags</Text>
              <View style={styles.tagWrap}>
                {profile.tags.map((t) => (
                  <View key={t} style={styles.tagChip}>
                    <Text style={styles.tagText}>{t}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Hinge-style Prompt #1 */}
          {profile.prompts && profile.prompts[0] && (
            <View style={styles.promptCard}>
              <Text style={styles.promptQuestion}>{profile.prompts[0].question}</Text>
              <Text style={styles.promptAnswer}>{profile.prompts[0].answer}</Text>
            </View>
          )}

          {/* Gallery Photo #2 */}
          {profile.galleryImages[1] && (
            <View style={styles.galleryWrapper}>
              <Image source={{ uri: profile.galleryImages[1] }} style={styles.galleryImg} />
            </View>
          )}

          {/* Basics Badges */}
          <View style={styles.cardSection}>
            <Text style={styles.sectionTitle}>Basics</Text>
            <View style={styles.tagWrap}>
              {profile.height && (
                <View style={styles.basicPill}>
                  <Feather name="user" color="#8E8E93" size={14} style={{ marginRight: 6 }} />
                  <Text style={styles.basicText}>{profile.height}</Text>
                </View>
              )}
              {profile.drinking && (
                <View style={styles.basicPill}>
                  <Ionicons name="wine-outline" color="#8E8E93" size={14} style={{ marginRight: 6 }} />
                  <Text style={styles.basicText}>{profile.drinking}</Text>
                </View>
              )}
              {profile.smoking && (
                <View style={styles.basicPill}>
                  <Feather name="slash" color="#8E8E93" size={14} style={{ marginRight: 6 }} />
                  <Text style={styles.basicText}>{profile.smoking}</Text>
                </View>
              )}
            </View>
          </View>

          {/* Prompt #2 */}
          {profile.prompts && profile.prompts[1] && (
            <View style={styles.promptCard}>
              <Text style={styles.promptQuestion}>{profile.prompts[1].question}</Text>
              <Text style={styles.promptAnswer}>{profile.prompts[1].answer}</Text>
            </View>
          )}

          {/* Gallery Photos #3, #4, #5, #6 */}
          {profile.galleryImages.slice(2, 6).map((imgUrl, i) => (
            <View key={i} style={styles.galleryWrapper}>
              <Image source={{ uri: imgUrl }} style={styles.galleryImg} />
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  cardOuterContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 32,
    overflow: 'hidden',
    backgroundColor: '#161619',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.45,
    shadowRadius: 24,
    elevation: 12,
    borderWidth: 1,
    borderColor: '#26262E',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  heroSection: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  topGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  bottomGradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 180,
  },
  topControls: {
    position: 'absolute',
    top: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 5,
  },
  deptBadge: {
    backgroundColor: 'rgba(26, 26, 32, 0.75)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  deptBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  glassCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(30, 30, 34, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  infoOverlay: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    zIndex: 5,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  nameText: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
  },
  badgeIcon: {
    marginLeft: 8,
    borderRadius: 12,
  },
  yearTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  yearPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 59, 122, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 122, 0.4)',
  },
  yearText: {
    color: '#FF3B7A',
    fontSize: 11,
    fontWeight: '700',
  },
  campusText: {
    color: '#C0C0C8',
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  realtimeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(40, 44, 40, 0.75)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.3)',
  },
  greenDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#4ADE80',
    marginRight: 8,
  },
  realtimeText: {
    color: '#E0E0E0',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollHintBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Extended Profile Styles
  extendedBody: {
    paddingHorizontal: 20,
    paddingTop: 20,
    backgroundColor: '#161619',
  },
  collegeDetailBox: {
    backgroundColor: '#201C24',
    padding: 14,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#382634',
  },
  collegeDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  collegeDeptTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  collegeYearSub: {
    color: '#FF3B7A',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metaText: {
    color: '#C0C0C8',
    fontSize: 14,
    fontWeight: '500',
  },
  cardSection: {
    marginTop: 18,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  bioText: {
    color: '#C0C0C8',
    fontSize: 14,
    lineHeight: 20,
  },
  tagWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: '#242428',
    borderWidth: 1,
    borderColor: '#303036',
  },
  tagText: {
    color: '#E0E0E8',
    fontSize: 12,
    fontWeight: '600',
  },
  promptCard: {
    backgroundColor: '#202026',
    borderRadius: 20,
    padding: 16,
    marginTop: 18,
    borderWidth: 1,
    borderColor: '#2D2D36',
  },
  promptQuestion: {
    color: '#8E8E93',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  promptAnswer: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  galleryWrapper: {
    marginTop: 18,
    borderRadius: 20,
    overflow: 'hidden',
    height: 260,
  },
  galleryImg: {
    width: '100%',
    height: '100%',
  },
  basicPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#242428',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#303036',
  },
  basicText: {
    color: '#8E8E93',
    fontSize: 12,
  },
});
