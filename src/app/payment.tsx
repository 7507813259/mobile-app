import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Colors, Spacing } from '@/constants/theme';

type Method = {
  id: string;
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  offer?: string;
};

const METHODS: Method[] = [
  { id: 'gpay', name: 'Google Pay', icon: 'logo-google', iconColor: '#4285F4', iconBg: '#FFFFFF' },
  {
    id: 'paytm',
    name: 'Paytm UPI',
    icon: 'wallet',
    iconColor: '#00BAF2',
    iconBg: '#E6F7FE',
    offer: 'Assured ₹10 to ₹150 cashback on Paytm UPI\ntransactions above ₹150',
  },
  {
    id: 'phonepe',
    name: 'PhonePe UPI',
    icon: 'phone-portrait',
    iconColor: '#5F259F',
    iconBg: '#EFE6F8',
    offer: 'Up to ₹100 cashback using RuPay Credit Card on\nUPI on transactions above ₹299',
  },
  { id: 'amazon', name: 'Amazon Pay UPI', icon: 'cart', iconColor: '#FF9900', iconBg: '#FFF1DA' },
];

export default function PaymentScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  const { amount = '0', customerId = '', service = 'Electricity' } = useLocalSearchParams<{
    amount?: string;
    customerId?: string;
    service?: string;
  }>();

  const [methodId, setMethodId] = useState<string>('gpay');

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={26} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.bharatConnect}>
          <Text style={styles.bharatText}>Bharat</Text>
          <Text style={[styles.bharatText, styles.bharatTextOrange]}>Connect</Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.title, { color: colors.text }]}>Payment Options</Text>
        <View style={styles.divider} />

        <View style={[styles.row, { backgroundColor: '#EFEFEF' }]}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>Amount</Text>
          <Text style={[styles.rowValue, { color: colors.text }]}>{amount}</Text>
        </View>

        <View style={[styles.row, { backgroundColor: '#EFEFEF', marginTop: Spacing.two }]}>
          <Text style={[styles.rowLabel, { color: colors.text }]}>
            {service} : {customerId}
          </Text>
          <Text style={[styles.rowValue, { color: colors.text }]}>{amount}</Text>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Methods</Text>

        <View style={[styles.methodsBlock, { backgroundColor: '#F5F5F7' }]}>
          <View style={styles.upiHeader}>
            <Text style={styles.upiLogo}>UPI</Text>
            <Text style={[styles.upiHeaderText, { color: colors.text }]}>Pay by any UPI App</Text>
          </View>

          <View style={[styles.methodsCard, { backgroundColor: colors.backgroundElement }]}>
            {METHODS.map((m, idx) => {
              const selected = methodId === m.id;
              return (
                <TouchableOpacity
                  key={m.id}
                  style={[styles.methodRow, idx !== METHODS.length - 1 && styles.methodRowBorder]}
                  onPress={() => setMethodId(m.id)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.methodIcon, { backgroundColor: m.iconBg }]}>
                    <Ionicons name={m.icon} size={20} color={m.iconColor} />
                  </View>
                  <View style={styles.methodTextWrap}>
                    <Text style={[styles.methodName, { color: colors.text }]}>{m.name}</Text>
                    {m.offer && (
                      <Text style={styles.methodOffer} numberOfLines={2}>
                        {m.offer}
                      </Text>
                    )}
                  </View>
                  <View style={[styles.radio, selected && styles.radioSelected]}>
                    {selected && <View style={styles.radioDot} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={[styles.payBtn, { backgroundColor: '#5B9BD5' }]}
            activeOpacity={0.85}
            onPress={() =>
              router.push({
                pathname: '/payment-status',
                params: { amount: String(amount), customerId: String(customerId), service: String(service) },
              })
            }
          >
            <Text style={styles.payText}>Pay Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
  },
  backBtn: { padding: 4 },
  bharatConnect: { flexDirection: 'row', alignItems: 'center' },
  bharatText: { fontSize: 18, fontWeight: 'bold', color: '#3F51B5' },
  bharatTextOrange: { color: '#FF7A1A', marginLeft: 4 },

  scrollContent: { paddingBottom: Spacing.six },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    paddingHorizontal: Spacing.four,
    marginTop: Spacing.three,
    marginBottom: Spacing.two,
  },
  divider: {
    height: 1,
    backgroundColor: '#E0E1E6',
    marginHorizontal: Spacing.four,
    marginBottom: Spacing.four,
  },

  row: {
    marginHorizontal: Spacing.four,
    paddingHorizontal: Spacing.three,
    paddingVertical: 14,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowLabel: { fontSize: 16, fontWeight: '600' },
  rowValue: { fontSize: 18, fontWeight: 'bold' },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingHorizontal: Spacing.four,
    marginTop: Spacing.five,
    marginBottom: Spacing.three,
  },

  methodsBlock: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.four,
  },
  upiHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.three, gap: 8 },
  upiLogo: { fontSize: 16, fontWeight: 'bold', color: '#3F51B5', fontStyle: 'italic' },
  upiHeaderText: { fontSize: 16, fontWeight: '600' },

  methodsCard: {
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
  },
  methodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 12,
  },
  methodRowBorder: { borderBottomWidth: 1, borderBottomColor: '#EFEFEF' },
  methodIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  methodTextWrap: { flex: 1 },
  methodName: { fontSize: 16, fontWeight: '500' },
  methodOffer: { fontSize: 12, color: '#2E7D32', marginTop: 2 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: { borderColor: '#000' },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#000',
  },

  payBtn: {
    marginTop: Spacing.four,
    alignSelf: 'center',
    paddingVertical: 14,
    paddingHorizontal: 64,
    borderRadius: 12,
  },
  payText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});
