import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, Text } from 'react-native';
import { Header } from '../components/Header';
import { CardDeck } from '../components/CardDeck';
import { FilterModal } from '../components/FilterModal';
import { ProfileDetailModal } from '../components/ProfileDetailModal';
import { MatchModal } from '../components/MatchModal';
import { PROFILES, INITIAL_FILTERS } from '../data/profiles';
import { Profile, FilterOptions } from '../types';

interface HomeScreenProps {
  onCardPress: (profile: Profile) => void;
  onOpenMatchChat?: (profile: Profile, messageText: string) => void;
  onOpenDiscoverySettings?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onCardPress,
  onOpenMatchChat,
  onOpenDiscoverySettings,
}) => {
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [detailProfile, setDetailProfile] = useState<Profile | null>(null);
  const [matchedProfile, setMatchedProfile] = useState<Profile | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterOptions>(INITIAL_FILTERS);

  const handleSwipeRight = (profile: Profile) => {
    setMatchedProfile(profile);
  };

  const handleSuperlike = (profile: Profile) => {
    showToast(`Superliked ${profile.name}! ⭐`);
    setMatchedProfile(profile);
  };

  const handleBoost = () => {
    showToast('🚀 Profile Boosted for 30 minutes!');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleApplyFilters = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header onOpenFilter={() => setFilterModalVisible(true)} />

      {/* Toast Alert Banner */}
      {toastMessage && (
        <View style={styles.toastContainer}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      )}

      <View style={styles.deckContainer}>
        <CardDeck
          profiles={PROFILES}
          onCardPress={onCardPress}
          onSwipeLeft={(p) => console.log('Passed:', p.name)}
          onSwipeRight={handleSwipeRight}
          onSuperlike={handleSuperlike}
          onBoost={handleBoost}
        />
      </View>

      {/* Discovery Filter Modal Sheet */}
      <FilterModal
        visible={filterModalVisible}
        filters={filters}
        onClose={() => setFilterModalVisible(false)}
        onApply={handleApplyFilters}
      />

      {/* Profile Detail Expand Drawer Modal */}
      <ProfileDetailModal
        visible={detailProfile !== null}
        profile={detailProfile}
        onClose={() => setDetailProfile(null)}
        onLike={(p) => handleSwipeRight(p)}
        onReject={(p) => console.log('Rejected:', p.name)}
      />

      {/* "It's a Match!" Overlay Screen */}
      <MatchModal
        visible={matchedProfile !== null}
        profile={matchedProfile}
        onClose={() => setMatchedProfile(null)}
        onSendMessage={(p, msg) => {
          if (onOpenMatchChat) onOpenMatchChat(p, msg);
        }}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214',
    justifyContent: 'space-between',
    position: 'relative',
  },
  deckContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  toastContainer: {
    position: 'absolute',
    top: 70,
    alignSelf: 'center',
    backgroundColor: 'rgba(26, 26, 32, 0.95)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    zIndex: 100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
