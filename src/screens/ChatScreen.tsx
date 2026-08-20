import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
  TextInput,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import { MOCK_CONVERSATIONS, PROFILES } from '../data/profiles';
import { Conversation, Message, Profile } from '../types';

interface ChatScreenProps {
  initialConversation?: Conversation | null;
  onSelectProfile: (profile: Profile) => void;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  initialConversation,
  onSelectProfile,
}) => {
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [activeConv, setActiveConv] = useState<Conversation | null>(initialConversation || null);
  const [inputText, setInputText] = useState('');

  const matchesList = PROFILES;

  const handleSendMessage = () => {
    if (!inputText.trim() || !activeConv) return;

    const newMessage: Message = {
      id: `m_${Date.now()}`,
      senderId: 'user',
      text: inputText.trim(),
      timestamp: 'Just now',
      isUser: true,
    };

    const updatedConv: Conversation = {
      ...activeConv,
      lastMessage: newMessage.text || 'Message',
      lastMessageTime: 'Just now',
      messages: [...activeConv.messages, newMessage],
    };

    setActiveConv(updatedConv);
    setConversations((prev) =>
      prev.map((c) => (c.id === updatedConv.id ? updatedConv : c))
    );
    setInputText('');

    // Simulate auto response after 1.5 seconds
    setTimeout(() => {
      const botResponse: Message = {
        id: `m_${Date.now() + 1}`,
        senderId: activeConv.profile.id,
        text: `That sounds wonderful! 😊 Can't wait to catch up.`,
        timestamp: 'Just now',
        isUser: false,
      };

      setActiveConv((curr) => {
        if (!curr || curr.id !== updatedConv.id) return curr;
        return {
          ...curr,
          lastMessage: botResponse.text || 'Message',
          messages: [...curr.messages, botResponse],
        };
      });
    }, 1500);
  };

  // Live Active Conversation Thread Screen
  if (activeConv) {
    return (
      <SafeAreaView style={styles.threadContainer}>
        {/* Thread Header */}
        <View style={styles.threadHeader}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => setActiveConv(null)}
            activeOpacity={0.7}
          >
            <Feather name="chevron-left" color="#FFFFFF" size={24} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.headerProfileInfo}
            onPress={() => onSelectProfile(activeConv.profile)}
            activeOpacity={0.8}
          >
            <Image source={{ uri: activeConv.profile.image }} style={styles.headerAvatar} />
            <View>
              <Text style={styles.headerName}>{activeConv.profile.name}</Text>
              <View style={styles.statusRow}>
                <View style={styles.greenDot} />
                <Text style={styles.statusText}>Active now</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
            <Feather name="more-vertical" color="#FFFFFF" size={20} />
          </TouchableOpacity>
        </View>

        {/* Message Thread History */}
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            style={styles.messagesScroll}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
          >
            {activeConv.messages.map((msg) => (
              <View
                key={msg.id}
                style={[
                  styles.messageBubble,
                  msg.isUser ? styles.userBubble : styles.otherBubble,
                ]}
              >
                <Text style={[styles.messageText, msg.isUser && styles.userMessageText]}>
                  {msg.text}
                </Text>
                <Text style={[styles.timeText, msg.isUser && styles.userTimeText]}>
                  {msg.timestamp}
                </Text>
              </View>
            ))}
          </ScrollView>

          {/* Message Input Box */}
          <View style={styles.inputBar}>
            <TextInput
              style={styles.textInput}
              placeholder={`Message ${activeConv.profile.name}...`}
              placeholderTextColor="#8E8E93"
              value={inputText}
              onChangeText={setInputText}
            />
            <TouchableOpacity
              style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
              onPress={handleSendMessage}
              disabled={!inputText.trim()}
              activeOpacity={0.8}
            >
              <Ionicons name="send" color="#FFFFFF" size={16} />
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  // Conversations List View
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
          <Feather name="search" color="#FFFFFF" size={20} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.listContent}>
        {/* Top Matches Carousel */}
        <Text style={styles.sectionTitle}>New Matches ({matchesList.length})</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.matchesScroll}
        >
          {matchesList.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.matchItem}
              onPress={() => onSelectProfile(item)}
              activeOpacity={0.8}
            >
              <View style={styles.avatarRing}>
                <Image source={{ uri: item.image }} style={styles.matchAvatar} />
              </View>
              <Text style={styles.matchName} numberOfLines={1}>
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Conversations List */}
        <Text style={styles.sectionTitle}>Recent Conversations</Text>
        <View style={styles.convList}>
          {conversations.map((conv) => (
            <TouchableOpacity
              key={conv.id}
              style={styles.convCard}
              onPress={() => setActiveConv(conv)}
              activeOpacity={0.8}
            >
              <View style={styles.convAvatarWrapper}>
                <Image source={{ uri: conv.profile.image }} style={styles.convAvatar} />
                {conv.profile.isLive && <View style={styles.onlineBadge} />}
              </View>

              <View style={styles.convInfo}>
                <View style={styles.convTopRow}>
                  <Text style={styles.convName}>{conv.profile.name}</Text>
                  <Text style={styles.convTime}>{conv.lastMessageTime}</Text>
                </View>
                <View style={styles.convBottomRow}>
                  <Text style={styles.convLastMsg} numberOfLines={1}>
                    {conv.lastMessage}
                  </Text>
                  {conv.unreadCount > 0 && (
                    <View style={styles.unreadBadge}>
                      <Text style={styles.unreadText}>{conv.unreadCount}</Text>
                    </View>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#141417',
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#242428',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#303036',
  },
  listContent: {
    paddingBottom: 100,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  matchesScroll: {
    paddingHorizontal: 20,
    gap: 16,
    paddingBottom: 24,
  },
  matchItem: {
    alignItems: 'center',
    width: 68,
  },
  avatarRing: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 2,
    borderColor: '#FF3B7A',
    padding: 2,
  },
  matchAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 32,
  },
  matchName: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  convList: {
    paddingHorizontal: 20,
  },
  convCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#222226',
  },
  convAvatarWrapper: {
    position: 'relative',
    marginRight: 14,
  },
  convAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4ADE80',
    borderWidth: 2,
    borderColor: '#141417',
  },
  convInfo: {
    flex: 1,
  },
  convTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  convName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  convTime: {
    color: '#8E8E93',
    fontSize: 12,
  },
  convBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  convLastMsg: {
    color: '#C0C0C8',
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
  unreadBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FF3B7A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  // Thread Screen Styles
  threadContainer: {
    flex: 1,
    backgroundColor: '#121214',
  },
  threadHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222226',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerProfileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  headerName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4ADE80',
    marginRight: 4,
  },
  statusText: {
    color: '#8E8E93',
    fontSize: 11,
  },
  messagesScroll: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  messageBubble: {
    maxWidth: '78%',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#FF3B7A',
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#242428',
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: '#303036',
  },
  messageText: {
    color: '#E0E0E8',
    fontSize: 15,
    lineHeight: 20,
  },
  userMessageText: {
    color: '#FFFFFF',
  },
  timeText: {
    color: '#8E8E93',
    fontSize: 10,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  userTimeText: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#222226',
    backgroundColor: '#161619',
    gap: 10,
  },
  textInput: {
    flex: 1,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#242428',
    paddingHorizontal: 18,
    color: '#FFFFFF',
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#303036',
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FF3B7A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#3A3A42',
    opacity: 0.5,
  },
});
