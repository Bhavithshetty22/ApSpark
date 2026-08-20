import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather, Ionicons } from '@expo/vector-icons';
import { PROFILES } from '../data/profiles';
import { Profile } from '../types';

interface LikesScreenProps {
  onSelectProfile: (profile: Profile) => void;
  onOpenChat: (profile: Profile) => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 52) / 2;

export const LikesScreen: React.FC<LikesScreenProps> = ({ onSelectProfile, onOpenChat }) => {
  const [activeSegment, setActiveSegment] = useState<'likes' | 'matches'>('likes');

  const likesList = PROFILES.slice(2, 8);
  const matchesList = PROFILES.slice(0, 4);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Activity</Text>
          <Text style={styles.headerSub}>Who's interested in you</Text>
        </View>
        <TouchableOpacity activeOpacity={0.85}>
          <LinearGradient
            colors={['#3A2A10', '#2A1C10']}
            style={styles.upgradeBtn}
          >
            <Ionicons name="sparkles" color="#FFBD14" size={14} style={{ marginRight: 5 }} />
            <Text style={styles.upgradeText}>Get Gold</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Segment Switcher */}
      <View style={styles.segmentContainer}>
        <TouchableOpacity
          style={[styles.segmentBtn, activeSegment === 'likes' && styles.segmentBtnActive]}
          onPress={() => setActiveSegment('likes')}
          activeOpacity={0.8}
        >
          <Ionicons
            name="heart"
            color={activeSegment === 'likes' ? '#FF3B7A' : '#5E5E6A'}
            size={14}
            style={{ marginRight: 6 }}
          />
          <Text style={[styles.segmentText, activeSegment === 'likes' && styles.segmentTextActive]}>
            Likes ({likesList.length + 6})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.segmentBtn, activeSegment === 'matches' && styles.segmentBtnActive]}
          onPress={() => setActiveSegment('matches')}
          activeOpacity={0.8}
        >
          <Ionicons
            name="people"
            color={activeSegment === 'matches' ? '#FF3B7A' : '#5E5E6A'}
            size={14}
            style={{ marginRight: 6 }}
          />
          <Text style={[styles.segmentText, activeSegment === 'matches' && styles.segmentTextActive]}>
            Matches ({matchesList.length})
          </Text>
        </TouchableOpacity>
      </View>

      {activeSegment === 'likes' ? (
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Gold Upgrade Banner */}
          <TouchableOpacity activeOpacity={0.88} style={styles.goldBannerWrapper}>
            <LinearGradient
              colors={['#28200C', '#1C1824', '#28200C']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.goldBanner}
            >
              <View style={styles.goldIconWrap}>
                <Ionicons name="flame" color="#FFBD14" size={28} />
              </View>
              <View style={styles.goldTextCol}>
                <Text style={styles.goldTitle}>Upgrade to Gold</Text>
                <Text style={styles.goldSub}>See who liked you & match instantly</Text>
              </View>
              <View style={styles.goldArrow}>
                <Ionicons name="chevron-forward" color="#FFBD14" size={18} />
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Count info line */}
          <View style={styles.likeCountRow}>
            <Text style={styles.likeCountText}>{likesList.length + 6} people liked your profile</Text>
            <Text style={styles.likeCountSub}>today</Text>
          </View>

          {/* Blurred Likes Grid */}
          <View style={styles.grid}>
            {likesList.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={styles.card}
                onPress={() => onSelectProfile(item)}
                activeOpacity={0.85}
              >
                <Image source={{ uri: item.image }} style={styles.cardImage} blurRadius={index > 1 ? 18 : 0} />
                <LinearGradient
                  colors={['transparent', 'rgba(8,8,12,0.9)']}
                  locations={[0.4, 1]}
                  style={StyleSheet.absoluteFillObject}
                />

                {/* Dept badge */}
                <View style={styles.cardTopBadge}>
                  <Text style={styles.cardTopBadgeText}>{item.department.split(' ')[0]}</Text>
                </View>

                <View style={styles.cardInfo}>
                  <Text style={styles.cardName} numberOfLines={1}>{item.name}, {item.age}</Text>
                  <Text style={styles.cardYear} numberOfLines={1}>{item.academicYear}</Text>
                </View>

                <TouchableOpacity
                  style={styles.heartActionBtn}
                  onPress={() => onOpenChat(item)}
                  activeOpacity={0.8}
                >
                  <Ionicons name="heart" color="#FF3B7A" size={15} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      ) : (
        <FlatList
          data={matchesList}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => onOpenChat(item)}
              activeOpacity={0.85}
            >
              <Image source={{ uri: item.image }} style={styles.cardImage} />
              <LinearGradient
                colors={['transparent', 'rgba(8,8,12,0.9)']}
                locations={[0.4, 1]}
                style={StyleSheet.absoluteFillObject}
              />

              {/* Live badge */}
              {item.isLive && (
                <View style={styles.liveBadge}>
                  <View style={styles.liveDot} />
                  <Text style={styles.liveText}>Live</Text>
                </View>
              )}

              <View style={styles.cardInfo}>
                <Text style={styles.cardName} numberOfLines={1}>{item.name}, {item.age}</Text>
                <View style={styles.matchedBadge}>
                  <Ionicons name="heart" color="#FF3B7A" size={10} style={{ marginRight: 3 }} />
                  <Text style={styles.matchedText}>Matched Today</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.chatActionBtn}
                onPress={() => onOpenChat(item)}
                activeOpacity={0.8}
              >
                <LinearGradient colors={['#FF3B7A', '#D4246B']} style={styles.chatBtnGrad}>
                  <Ionicons name="chatbubble-ellipses" color="#FFFFFF" size={14} />
                </LinearGradient>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />
      )}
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
    marginBottom: 18,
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
  upgradeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#5C4A1A',
  },
  upgradeText: {
    color: '#FFBD14',
    fontSize: 12,
    fontWeight: '700',
  },
  segmentContainer: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: '#161618',
    borderRadius: 26,
    padding: 4,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#222228',
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 22,
  },
  segmentBtnActive: {
    backgroundColor: '#1E1E24',
    borderWidth: 1,
    borderColor: '#2C2C34',
  },
  segmentText: {
    color: '#5E5E6A',
    fontSize: 14,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 110,
  },
  goldBannerWrapper: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#4A3B18',
  },
  goldBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  goldIconWrap: {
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
  },
  goldTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  goldSub: {
    color: '#8E8E93',
    fontSize: 12,
    marginTop: 2,
  },
  goldArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 189, 20, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  likeCountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    gap: 6,
  },
  likeCountText: {
    color: '#8E8E93',
    fontSize: 13,
    fontWeight: '600',
  },
  likeCountSub: {
    color: '#FF3B7A',
    fontSize: 13,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 14,
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.4,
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
  cardTopBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(15,15,20,0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  cardTopBadgeText: {
    color: '#C0C0C8',
    fontSize: 9,
    fontWeight: '700',
  },
  cardInfo: {
    position: 'absolute',
    bottom: 48,
    left: 12,
    right: 12,
  },
  cardName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cardYear: {
    color: '#FF3B7A',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  matchedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    backgroundColor: 'rgba(255, 59, 122, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 122, 0.3)',
  },
  matchedText: {
    color: '#FF3B7A',
    fontSize: 10,
    fontWeight: '700',
  },
  liveBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15,15,20,0.8)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.3)',
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4ADE80',
    marginRight: 5,
  },
  liveText: {
    color: '#4ADE80',
    fontSize: 10,
    fontWeight: '700',
  },
  heartActionBtn: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255, 59, 122, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 59, 122, 0.4)',
  },
  chatActionBtn: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    overflow: 'hidden',
  },
  chatBtnGrad: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
