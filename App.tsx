import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { HomeScreen } from './src/screens/HomeScreen';
import { StoryScreen } from './src/screens/StoryScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { LikesScreen } from './src/screens/LikesScreen';
import { ChatScreen } from './src/screens/ChatScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { SplashScreen } from './src/screens/SplashScreen';
import { FilterModal } from './src/components/FilterModal';
import { FloatingTabBar } from './src/components/FloatingTabBar';
import { TabType, Profile, Conversation, FilterOptions } from './src/types';
import { MOCK_CONVERSATIONS, INITIAL_FILTERS } from './src/data/profiles';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedStoryProfile, setSelectedStoryProfile] = useState<Profile | null>(null);
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null);
  const [discoveryModalOpen, setDiscoveryModalOpen] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>(INITIAL_FILTERS);


  const handleSelectProfile = (profile: Profile) => {
    setSelectedStoryProfile(profile);
  };

  const handleOpenChatForProfile = (profile: Profile) => {
    let conv = MOCK_CONVERSATIONS.find((c) => c.profile.id === profile.id);
    if (!conv) {
      conv = {
        id: `conv_${profile.id}`,
        profile,
        lastMessage: 'Matched with you! Say hello 👋',
        lastMessageTime: 'Just now',
        unreadCount: 0,
        messages: [
          {
            id: `m_init`,
            senderId: profile.id,
            text: `Hey there! We matched ✨`,
            timestamp: 'Just now',
            isUser: false,
          },
        ],
      };
    }
    setActiveConversation(conv);
    setActiveTab('chat');
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar style="light" />

      {/* Splash Screen — shown first on launch */}
      {showSplash ? (
        <SplashScreen onFinish={() => setShowSplash(false)} />
      ) : (
      <>
      {/* Main Active Application Content */}
      <View style={styles.content}>
        {selectedStoryProfile ? (
          <StoryScreen
            profile={selectedStoryProfile}
            onClose={() => setSelectedStoryProfile(null)}
          />
        ) : (
          <>
            {activeTab === 'home' && (
              <HomeScreen
                onCardPress={handleSelectProfile}
                onOpenMatchChat={(p) => handleOpenChatForProfile(p)}
                onOpenDiscoverySettings={() => setDiscoveryModalOpen(true)}
              />
            )}

            {activeTab === 'explore' && (
              <ExploreScreen onSelectProfile={handleSelectProfile} />
            )}

            {activeTab === 'likes' && (
              <LikesScreen
                onSelectProfile={handleSelectProfile}
                onOpenChat={handleOpenChatForProfile}
              />
            )}

            {activeTab === 'chat' && (
              <ChatScreen
                initialConversation={activeConversation}
                onSelectProfile={handleSelectProfile}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileScreen
                onOpenDiscoverySettings={() => setDiscoveryModalOpen(true)}
              />
            )}
          </>
        )}
      </View>

      {/* Discovery Preferences Modal */}
      <FilterModal
        visible={discoveryModalOpen}
        filters={filters}
        onClose={() => setDiscoveryModalOpen(false)}
        onApply={(newFilters) => setFilters(newFilters)}
      />

      {/* Floating Dark Glass Bottom Navigation Bar */}
      {!selectedStoryProfile && (
        <FloatingTabBar
          activeTab={activeTab}
          onTabChange={(tab) => {
            if (tab !== 'chat') setActiveConversation(null);
            setActiveTab(tab);
          }}
        />
      )}
      </>
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0A0A0E',
  },
  content: {
    flex: 1,
    position: 'relative',
  },
});
