import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { 
  Send, 
  Mic, 
  Sparkles, 
  Brain, 
  HelpCircle, 
  ShoppingBag, 
  Clock 
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../src/theme';
import { useHousehold } from '../src/context/HouseholdContext';
import { Header } from '../src/components/Header';
import { Card } from '../src/components/Card';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  actionUrl?: string;
  actionText?: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: "Namaste Harsh! 🙏 I'm your GharLoop household memory. Ask me anything about what's in stock, expiring soon, family requests, or grocery trips.",
    timestamp: 'Just now',
  },
];

const SUGGESTED_PROMPTS = [
  'What should we use first?',
  'Do we have ketchup?',
  'What do we need from D-Mart?',
  'What is expiring this week?',
  'Did Mom request anything?',
  'What will likely run out next?',
];

export default function AskGharLoopScreen() {
  const router = useRouter();
  const { inventory, shoppingList, familyRequests } = useHousehold();

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages, isTyping]);

  const generateAIResponse = (query: string): ChatMessage => {
    const q = query.toLowerCase();

    if (q.includes('use first') || q.includes('first')) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: '🧀 Use the Amul Cheese block first! It expires tomorrow (Aug 21), and you already have sandwich spread at home. Milk is also expiring in 3 days.',
        timestamp: 'Just now',
        actionText: "View Today's Brief",
        actionUrl: '/today-brief',
      };
    }

    if (q.includes('ketchup')) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: "🥫 Yes, you have 2 bottles of Maggi Ketchup at home (1 sealed in pantry + 1 open bottle in the fridge door shelf at 70% level). You do NOT need to buy ketchup on your next trip.",
        timestamp: 'Just now',
        actionText: 'View in Inventory',
        actionUrl: '/inventory',
      };
    }

    if (q.includes('d-mart') || q.includes('need from') || q.includes('shopping')) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: '🛒 You have 7 items queued for D-Mart, including Surf Excel 2kg (requested by Mom), Good Day biscuits, Milk (2 packets), Tea refill, and Sugar. Estimated total is ~₹1,240.',
        timestamp: 'Just now',
        actionText: 'Open Shopping Mode',
        actionUrl: '/shopping-mode',
      };
    }

    if (q.includes('expir')) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: '⏰ 2 items need your attention this week: Amul Cheese (expires tomorrow, Aug 21) and Amul Taaza Milk (expires Aug 23).',
        timestamp: 'Just now',
        actionText: 'Open Inventory',
        actionUrl: '/inventory',
      };
    }

    if (q.includes('mom') || q.includes('request')) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: '👩 Mom requested 2 items for the next D-Mart trip: "Surf Excel Matic 2kg" and "Britannia Good Day Biscuits". Both are assigned to you.',
        timestamp: 'Just now',
        actionText: 'View Family Requests',
        actionUrl: '/family',
      };
    }

    if (q.includes('run out') || q.includes('low')) {
      return {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: '⚠️ Red Label Tea is down to ~100g (3 days left at 4 cups/day), and Surf Excel is at ~10% capacity. Both are queued to your restock list.',
        timestamp: 'Just now',
        actionText: 'View Low Stock',
        actionUrl: '/inventory',
      };
    }

    return {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: `Based on your household inventory of ${inventory.length} items, your pantry is in great shape! Let me know if you want to scan a receipt or check a specific product.`,
      timestamp: 'Just now',
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: text.trim(),
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const response = generateAIResponse(text);
      setMessages((prev) => [...prev, response]);
    }, 900);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Header
        title="Ask GharLoop"
        subtitle="Household AI Assistant"
        showBack={true}
        showNotif={false}
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Messages List */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg) => {
            const isAI = msg.sender === 'ai';
            return (
              <View
                key={msg.id}
                style={[
                  styles.messageBubbleWrapper,
                  isAI ? styles.aiWrapper : styles.userWrapper,
                ]}
              >
                {isAI && (
                  <View style={styles.aiAvatarCircle}>
                    <Brain size={16} color={Colors.primary} />
                  </View>
                )}

                <View
                  style={[
                    styles.messageBubble,
                    isAI ? styles.aiBubble : styles.userBubble,
                  ]}
                >
                  <Text
                    style={[
                      styles.messageText,
                      isAI ? styles.aiMessageText : styles.userMessageText,
                    ]}
                  >
                    {msg.text}
                  </Text>

                  {msg.actionText && msg.actionUrl && (
                    <TouchableOpacity
                      style={styles.actionBtn}
                      onPress={() => router.push(msg.actionUrl as any)}
                    >
                      <Text style={styles.actionBtnText}>{msg.actionText} →</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}

          {isTyping && (
            <View style={[styles.messageBubbleWrapper, styles.aiWrapper]}>
              <View style={styles.aiAvatarCircle}>
                <Sparkles size={16} color={Colors.primary} />
              </View>
              <View style={[styles.messageBubble, styles.aiBubble, { paddingVertical: 10 }]}>
                <Text style={styles.typingText}>Thinking with household memory...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* Suggested Prompts Carousel */}
        <View style={styles.suggestionsWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestionsScroll}
          >
            {SUGGESTED_PROMPTS.map((prompt, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.promptChip}
                onPress={() => handleSendMessage(prompt)}
                activeOpacity={0.7}
              >
                <Text style={styles.promptChipText}>{prompt}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Input Bar with Voice Simulation */}
        <View style={styles.inputBar}>
          <TouchableOpacity
            style={styles.micBtn}
            onPress={() => handleSendMessage('What should we use first?')}
          >
            <Mic size={20} color={Colors.primary} />
          </TouchableOpacity>

          <TextInput
            style={styles.textInput}
            placeholder="Ask about groceries, stock, expiry..."
            placeholderTextColor={Colors.textMuted}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={() => handleSendMessage()}
            returnKeyType="send"
          />

          <TouchableOpacity
            style={[styles.sendBtn, !inputText.trim() && styles.sendBtnDisabled]}
            onPress={() => handleSendMessage()}
            disabled={!inputText.trim()}
          >
            <Send size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  messageBubbleWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.xs + 2,
  },
  aiWrapper: {
    justifyContent: 'flex-start',
  },
  userWrapper: {
    justifyContent: 'flex-end',
  },
  aiAvatarCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  messageBubble: {
    maxWidth: '82%',
    paddingHorizontal: Spacing.md + 2,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  aiBubble: {
    backgroundColor: Colors.surface,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
  userBubble: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  messageText: {
    ...Typography.bodyMedium,
    lineHeight: 21,
  },
  aiMessageText: {
    color: Colors.textPrimary,
  },
  userMessageText: {
    color: '#FFFFFF',
  },
  typingText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  actionBtn: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.xs,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  actionBtnText: {
    ...Typography.caption,
    fontWeight: '700',
    color: Colors.primary,
  },
  suggestionsWrapper: {
    paddingVertical: Spacing.xs + 2,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    backgroundColor: Colors.surface,
  },
  suggestionsScroll: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.xs + 2,
  },
  promptChip: {
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: Spacing.md,
    paddingVertical: 7,
    borderRadius: BorderRadius.round,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  promptChipText: {
    ...Typography.caption,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    gap: Spacing.sm,
  },
  micBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    ...Typography.bodyMedium,
    flex: 1,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.round,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    color: Colors.textPrimary,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: '#D1D5DB',
  },
});
