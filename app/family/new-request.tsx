import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  TextInput 
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  ArrowLeft, 
  Settings, 
  Mic, 
  Sparkles, 
  Volume2, 
  Edit3, 
  ShoppingBag, 
  Users, 
  Store, 
  User, 
  ChevronRight, 
  CheckCircle2, 
  Lock,
  Check
} from 'lucide-react-native';
import { Colors, Typography, BorderRadius, Spacing, Shadows } from '../../src/theme';
import { useHousehold } from '../../src/context/HouseholdContext';
import { StoreType } from '../../src/types';

const DEMO_SAMPLES = [
  {
    title: 'Mom Hindi\nVoice Prompt',
    raw: 'Mummy, D-Mart jao toh\nSurf Excel ka 2kg wala box le aana',
    item: 'Surf Excel Matic Front Load 2kg',
    requestedBy: 'Mom',
    store: 'D-Mart' as StoreType,
    assignedTo: 'Harsh',
  },
  {
    title: 'Dad Coffee\nRequest',
    raw: 'Shaam ko aate waqt coffee ka naya pouch lete aana',
    item: 'Tata Coffee Grand 50g',
    requestedBy: 'Dad',
    store: 'Local Store' as StoreType,
    assignedTo: 'Harsh',
  },
  {
    title: 'Grocery\nReminder',
    raw: 'Blinkit se Britannia Good Day biscuits mangwa lena',
    item: 'Britannia Good Day Butter Biscuits',
    requestedBy: 'Harsh',
    store: 'Blinkit' as StoreType,
    assignedTo: 'Harsh',
  },
];

export default function NewFamilyRequestScreen() {
  const router = useRouter();
  const { addFamilyRequest } = useHousehold();

  const [inputQuery, setInputQuery] = useState(
    'Mummy, D-Mart jao toh\nSurf Excel ka 2kg wala box le aana'
  );
  const [selectedRequestedBy, setSelectedRequestedBy] = useState('Mom');
  const [selectedAssignedTo, setSelectedAssignedTo] = useState('Harsh');
  const [selectedStore, setSelectedStore] = useState<StoreType>('D-Mart');
  const [isRecording, setIsRecording] = useState(false);

  const handleApplyPreset = (preset: typeof DEMO_SAMPLES[0]) => {
    setInputQuery(preset.raw);
    setSelectedRequestedBy(preset.requestedBy);
    setSelectedAssignedTo(preset.assignedTo);
    setSelectedStore(preset.store);
  };

  const handleSimulateVoice = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      handleApplyPreset(DEMO_SAMPLES[0]);
    }, 1200);
  };

  const handleSaveRequest = () => {
    addFamilyRequest({
      item: 'Surf Excel Matic Front Load 2kg',
      requestedBy: selectedRequestedBy,
      assignedTo: selectedAssignedTo,
      store: selectedStore,
      rawVoiceInput: inputQuery,
    });
    router.replace('/(tabs)/family');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        {/* 1. Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.circleBtn} 
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <ArrowLeft size={18} color="#1D2421" />
          </TouchableOpacity>

          <View style={styles.headerTitleCol}>
            <Text style={styles.headerTitle}>New Household Request</Text>
            <Text style={styles.headerSubtitle}>Voice or Text • Natural Language</Text>
          </View>

          <TouchableOpacity 
            style={styles.circleBtn} 
            onPress={() => router.push('/profile')}
            activeOpacity={0.7}
          >
            <Settings size={18} color="#26543F" />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.mainScroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* 2. Hero Voice Card */}
          <LinearGradient
            colors={['#FFFFFF', '#F2FAF5', '#EAF5EE']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroVoiceCard}
          >
            {/* Decorative subtle sparkles */}
            <Text style={styles.sparkleTopLeft}>✦</Text>
            <Text style={styles.sparkleBottomLeft}>✦</Text>
            <Text style={styles.sparkleTopRight}>✦</Text>

            <View style={styles.heroLeftCol}>
              <Text style={styles.heroMainText}>
                Tap <Text style={{ color: '#16A34A' }}>Mic</Text> to{'\n'}Speak Request
              </Text>

              {/* Audio Waveform Indicator with dotted trail */}
              <View style={styles.waveformRow}>
                <Text style={styles.waveformDots}>••••••</Text>
                <View style={[styles.waveBar, { height: 6 }]} />
                <View style={[styles.waveBar, { height: 10 }]} />
                <View style={[styles.waveBar, { height: 16 }]} />
                <View style={[styles.waveBar, { height: 12 }]} />
                <View style={[styles.waveBar, { height: 8 }]} />
                <View style={[styles.waveBar, { height: 14 }]} />
                <View style={[styles.waveBar, { height: 6 }]} />
                <View style={[styles.waveBar, { height: 10 }]} />
                <View style={[styles.waveBar, { height: 4 }]} />
                <Text style={styles.waveformDots}>••••••••</Text>
              </View>

              <Text style={styles.heroQuote}>
                “Mummy, D-Mart jao toh{'\n'}Surf le aana”
              </Text>
            </View>

            <View style={styles.heroRightCol}>
              {/* Ripple Circles */}
              <View style={styles.rippleOuter}>
                <View style={styles.rippleInner}>
                  <TouchableOpacity
                    style={[styles.micBigBtn, isRecording && styles.micBigBtnRecording]}
                    onPress={handleSimulateVoice}
                    activeOpacity={0.85}
                  >
                    <Mic size={28} color="#FFFFFF" strokeWidth={2.4} />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </LinearGradient>

          {/* 3. TRY DEMO VOICE SAMPLES */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeadingLabel}>TRY DEMO VOICE SAMPLES</Text>
            <View style={styles.demoSamplesRow}>
              <ScrollView 
                horizontal 
                showsHorizontalScrollIndicator={false} 
                contentContainerStyle={styles.demoSamplesScroll}
              >
                {DEMO_SAMPLES.map((sample, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.demoSampleCard}
                    onPress={() => handleApplyPreset(sample)}
                    activeOpacity={0.75}
                  >
                    <View style={styles.sampleSpeakerCircle}>
                      <Volume2 size={14} color="#16A34A" />
                    </View>
                    <Text style={styles.sampleCardText}>{sample.title}</Text>
                  </TouchableOpacity>
                ))}

                <TouchableOpacity style={styles.nextArrowBtn} activeOpacity={0.7}>
                  <ChevronRight size={16} color="#66716C" />
                </TouchableOpacity>
              </ScrollView>
            </View>
          </View>

          {/* 4. RAW MESSAGE / VOICE TRANSCRIPTION */}
          <View style={styles.sectionBlock}>
            <Text style={styles.sectionHeadingLabel}>RAW MESSAGE / VOICE TRANSCRIPTION</Text>
            <View style={styles.transcriptionCard}>
              <Text style={styles.quoteIconText}>❝</Text>
              <View style={styles.transcriptionTextCol}>
                <Text style={styles.transcriptionLine1}>Mummy, D-Mart jao toh</Text>
                <Text style={styles.transcriptionLine2}>Surf Excel ka 2kg wala box le aana</Text>
              </View>
              <TouchableOpacity style={styles.editPencilBtn} activeOpacity={0.7}>
                <Edit3 size={15} color="#26543F" />
              </TouchableOpacity>
            </View>
          </View>

          {/* 5. AI UNDERSTANDING & ASSIGNMENT CARD */}
          <View style={styles.aiAssignmentCard}>
            <View style={styles.aiCardHeaderRow}>
              <Sparkles size={14} color="#16A34A" />
              <Text style={styles.aiCardHeaderText}>AI UNDERSTANDING & ASSIGNMENT</Text>
            </View>

            {/* Row 1: Detected Item */}
            <View style={styles.aiCardRow}>
              <View style={styles.aiRowIconCircle}>
                <ShoppingBag size={16} color="#26543F" />
              </View>
              <View style={styles.aiRowCenterCol}>
                <Text style={styles.aiRowLabel}>Detected Item</Text>
                <Text style={styles.aiRowBoldValue}>Surf Excel Matic Front Load 2kg</Text>
              </View>
              <Image 
                source={require('../../assets/images/detergent_bottle.jpg')} 
                style={styles.detectedItemThumb} 
              />
            </View>

            {/* Row 2: Requested By */}
            <View style={styles.aiCardRow}>
              <View style={styles.aiRowIconCircle}>
                <Users size={16} color="#26543F" />
              </View>
              <View style={styles.aiRowCenterCol}>
                <Text style={styles.aiRowLabel}>Requested By</Text>
                <View style={styles.familyPillsRow}>
                  {/* Mom */}
                  <TouchableOpacity
                    style={[
                      styles.familySelectPill,
                      selectedRequestedBy === 'Mom' && styles.familySelectPillActive
                    ]}
                    onPress={() => setSelectedRequestedBy('Mom')}
                    activeOpacity={0.75}
                  >
                    <Image 
                      source={require('../../assets/images/mom_avatar.jpg')} 
                      style={styles.pillAvatarSmall} 
                    />
                    <Text style={[styles.familySelectPillText, selectedRequestedBy === 'Mom' && styles.familySelectPillTextActive]}>
                      Mom
                    </Text>
                  </TouchableOpacity>

                  {/* Dad */}
                  <TouchableOpacity
                    style={[
                      styles.familySelectPill,
                      selectedRequestedBy === 'Dad' && styles.familySelectPillActive
                    ]}
                    onPress={() => setSelectedRequestedBy('Dad')}
                    activeOpacity={0.75}
                  >
                    <Text style={{ fontSize: 13, marginRight: 3 }}>🧔</Text>
                    <Text style={[styles.familySelectPillText, selectedRequestedBy === 'Dad' && styles.familySelectPillTextActive]}>
                      Dad
                    </Text>
                  </TouchableOpacity>

                  {/* Harsh */}
                  <TouchableOpacity
                    style={[
                      styles.familySelectPill,
                      selectedRequestedBy === 'Harsh' && styles.familySelectPillActive
                    ]}
                    onPress={() => setSelectedRequestedBy('Harsh')}
                    activeOpacity={0.75}
                  >
                    <Image 
                      source={require('../../assets/images/Animated.png')} 
                      style={styles.pillAvatarSmall} 
                    />
                    <Text style={[styles.familySelectPillText, selectedRequestedBy === 'Harsh' && styles.familySelectPillTextActive]}>
                      Harsh
                    </Text>
                  </TouchableOpacity>

                  {/* Ananya */}
                  <TouchableOpacity
                    style={[
                      styles.familySelectPill,
                      selectedRequestedBy === 'Ananya' && styles.familySelectPillActive
                    ]}
                    onPress={() => setSelectedRequestedBy('Ananya')}
                    activeOpacity={0.75}
                  >
                    <Text style={{ fontSize: 13, marginRight: 3 }}>👧</Text>
                    <Text style={[styles.familySelectPillText, selectedRequestedBy === 'Ananya' && styles.familySelectPillTextActive]}>
                      Ananya
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>

            {/* Row 3: Store Assigned */}
            <View style={styles.aiCardRow}>
              <View style={styles.aiRowIconCircle}>
                <Store size={16} color="#26543F" />
              </View>
              <View style={styles.aiRowCenterCol}>
                <Text style={styles.aiRowLabel}>Store Assigned</Text>
                <View style={styles.storePillsRow}>
                  {(['D-Mart', 'Blinkit', 'Zepto', 'Local Store'] as StoreType[]).map((st) => {
                    const isSelected = selectedStore === st;
                    return (
                      <TouchableOpacity
                        key={st}
                        style={[
                          styles.storeSelectPill,
                          isSelected && styles.storeSelectPillActive
                        ]}
                        onPress={() => setSelectedStore(st)}
                        activeOpacity={0.75}
                      >
                        <Text style={[styles.storeSelectPillText, isSelected && styles.storeSelectPillTextActive]}>
                          {st}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>

            {/* Row 4: Assigned To */}
            <View style={[styles.aiCardRow, { borderBottomWidth: 0, paddingBottom: 0 }]}>
              <View style={styles.aiRowIconCircle}>
                <User size={16} color="#26543F" />
              </View>
              <View style={styles.aiRowCenterCol}>
                <Text style={styles.aiRowLabel}>Assigned To</Text>
                <Text style={styles.aiRowBoldValue}>Harsh (Next going to D-Mart)</Text>
              </View>
              <ChevronRight size={16} color="#66716C" />
            </View>
          </View>

          {/* 6. BOTTOM ACTION BUTTON & SYNC NOTICE */}
          <TouchableOpacity
            style={styles.submitSyncBtn}
            onPress={handleSaveRequest}
            activeOpacity={0.85}
          >
            <CheckCircle2 size={20} color="#FFFFFF" />
            <Text style={styles.submitSyncBtnText}>Add Request & Sync with Family</Text>
          </TouchableOpacity>

          <View style={styles.securityNoticeRow}>
            <Lock size={12} color="#66716C" />
            <Text style={styles.securityNoticeText}>
              Your request will be synced with all family members
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAF9',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEAE2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleCol: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#1D2421',
  },
  headerSubtitle: {
    fontSize: 11.5,
    color: '#66716C',
    marginTop: 1,
  },
  mainScroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 40,
  },
  heroVoiceCard: {
    borderRadius: 24,
    padding: 18,
    paddingRight: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E2EFE7',
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
    minHeight: 154,
  },
  sparkleTopLeft: {
    position: 'absolute',
    top: 24,
    left: '46%',
    color: '#86EFAC',
    fontSize: 10,
  },
  sparkleBottomLeft: {
    position: 'absolute',
    bottom: 28,
    left: '45%',
    color: '#86EFAC',
    fontSize: 11,
  },
  sparkleTopRight: {
    position: 'absolute',
    top: 20,
    right: 32,
    color: '#86EFAC',
    fontSize: 13,
  },
  heroLeftCol: {
    flex: 1,
    paddingRight: 6,
    zIndex: 2,
  },
  heroMainText: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1D2421',
    lineHeight: 24,
  },
  waveformRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginVertical: 8,
  },
  waveformDots: {
    color: '#86EFAC',
    fontSize: 10,
    letterSpacing: 2,
  },
  waveBar: {
    width: 2.5,
    borderRadius: 1.5,
    backgroundColor: '#16A34A',
  },
  heroQuote: {
    fontSize: 11.5,
    color: '#26543F',
    fontStyle: 'italic',
    lineHeight: 16,
  },
  heroRightCol: {
    width: 112,
    height: 112,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginRight: 4,
    top: 0,
  },
  rippleOuter: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: 'rgba(38, 84, 63, 0.06)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rippleInner: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: 'rgba(38, 84, 63, 0.12)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  micBigBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#26543F',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  micBigBtnRecording: {
    backgroundColor: '#DC2626',
    transform: [{ scale: 1.08 }],
  },
  sectionBlock: {
    marginBottom: 16,
  },
  sectionHeadingLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#66716C',
    letterSpacing: 0.4,
    marginBottom: 8,
  },
  demoSamplesRow: {
    height: 54,
  },
  demoSamplesScroll: {
    gap: 8,
    alignItems: 'center',
  },
  demoSampleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    gap: 8,
    height: 48,
    ...Shadows.sm,
  },
  sampleSpeakerCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EAF3EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sampleCardText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1D2421',
    lineHeight: 14,
  },
  nextArrowBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#ECEAE2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  transcriptionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadows.sm,
  },
  quoteIconText: {
    fontSize: 22,
    color: '#16A34A',
    fontWeight: '800',
    marginRight: 10,
    top: -4,
  },
  transcriptionTextCol: {
    flex: 1,
  },
  transcriptionLine1: {
    fontSize: 13,
    color: '#1D2421',
    fontWeight: '500',
  },
  transcriptionLine2: {
    fontSize: 13,
    color: '#1D2421',
    fontWeight: '500',
    marginTop: 2,
  },
  editPencilBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F4F9F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiAssignmentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#ECEAE2',
    marginBottom: 16,
    ...Shadows.sm,
  },
  aiCardHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 14,
  },
  aiCardHeaderText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#16A34A',
    letterSpacing: 0.3,
  },
  aiCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
    paddingBottom: 12,
    marginBottom: 12,
  },
  aiRowIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EAF3EE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  aiRowCenterCol: {
    flex: 1,
  },
  aiRowLabel: {
    fontSize: 10.5,
    color: '#66716C',
    marginBottom: 4,
  },
  aiRowBoldValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#1D2421',
  },
  detectedItemThumb: {
    width: 36,
    height: 42,
    resizeMode: 'contain',
  },
  familyPillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  familySelectPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAF9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  familySelectPillActive: {
    backgroundColor: '#DCFCE7',
    borderColor: '#16A34A',
  },
  pillAvatarSmall: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginRight: 4,
  },
  familySelectPillText: {
    fontSize: 11.5,
    color: '#1D2421',
    fontWeight: '600',
  },
  familySelectPillTextActive: {
    color: '#16A34A',
    fontWeight: '700',
  },
  storePillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  storeSelectPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: '#F8FAF9',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  storeSelectPillActive: {
    backgroundColor: '#26543F',
    borderColor: '#26543F',
  },
  storeSelectPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1D2421',
  },
  storeSelectPillTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  submitSyncBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#26543F',
    borderRadius: 16,
    height: 52,
    gap: 8,
    marginBottom: 10,
    ...Shadows.md,
  },
  submitSyncBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  securityNoticeRow: {
    backgroundColor: '#F8FAF9',
    borderRadius: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  securityNoticeText: {
    fontSize: 11,
    color: '#66716C',
  },
});
