import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  FlatList,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Spacing } from '@/constants/theme';

type Provider = {
  id: string;
  name: string;
  logo?: string;
};

const PROVIDERS: Provider[] = [
  { id: 'ugvcl', name: 'Uttar Gujarat Vij Company Limited (UGVCL)' },
  { id: 'cesc', name: 'Calcutta Electric SUpply Corporation (CESC)' },
  { id: 'mpmkvvcl_urban', name: 'Madhya Pradesh Madhya Kshetra Vidyut Vitaran Co. Ltd- Urban' },
  { id: 'hescom', name: 'Hubli Electricity Supply Company Ltd' },
  { id: 'pondy', name: 'Government of Puducherry Electricity Department' },
  { id: 'jbvnl', name: 'Jharkhand Bijli Vitran Nigam Ltd' },
  { id: 'adani', name: 'Adani Electricity Mumbai Limited' },
  { id: 'apcpdcl', name: 'Andhra Pradesh Central Power Distribution Company Ltd' },
  { id: 'apepdcl', name: 'Andhra Pradesh Eastern Power Distribution Co. Ltd' },
  { id: 'apspdcl', name: 'Andhra Pradesh Southern Power Distribution Company Ltd' },
  { id: 'assam', name: 'Assam Power Distribution Company Ltd' },
  { id: 'bescom', name: 'Bangalore Electricity Supply Company Ltd (BESCOM)' },
  { id: 'bsesrajdhani', name: 'BSES Rajdhani Power Limited' },
  { id: 'bsesyamuna', name: 'BSES Yamuna Power Limited' },
  { id: 'cspdcl', name: 'Chhattisgarh State Power Distribution Co. Ltd' },
  { id: 'dgvcl', name: 'Dakshin Gujarat Vij Company Ltd (DGVCL)' },
  { id: 'dhbvn', name: 'Dakshin Haryana Bijli Vitran Nigam (DHBVN)' },
  { id: 'gescom', name: 'Gulbarga Electricity Supply Company Ltd (GESCOM)' },
  { id: 'hescom2', name: 'Hubli Electricity Supply Company Ltd (HESCOM)' },
  { id: 'jvvnl', name: 'Jaipur Vidyut Vitran Nigam Ltd (JVVNL)' },
  { id: 'jdvvnl', name: 'Jodhpur Vidyut Vitran Nigam Ltd (JdVVNL)' },
  { id: 'kseb', name: 'Kerala State Electricity Board Ltd (KSEB)' },
  { id: 'mescom', name: 'Mangalore Electricity Supply Company Ltd (MESCOM)' },
  { id: 'mpmkvvcl_rural', name: 'Madhya Pradesh Madhya Kshetra Vidyut Vitaran Co. Ltd- Rural' },
  { id: 'mppkvvcl', name: 'Madhya Pradesh Paschim Kshetra Vidyut Vitaran Co. Ltd' },
  { id: 'mppkvvcl_e', name: 'Madhya Pradesh Poorv Kshetra Vidyut Vitaran Co. Ltd' },
  { id: 'msedcl', name: 'Maharashtra State Electricity Distribution Co. Ltd (MSEDCL)' },
  { id: 'noidapower', name: 'Noida Power Company Limited' },
  { id: 'pgvcl', name: 'Paschim Gujarat Vij Company Ltd (PGVCL)' },
  { id: 'pspcl', name: 'Punjab State Power Corporation Ltd (PSPCL)' },
  { id: 'sbpdcl', name: 'South Bihar Power Distribution Company Ltd' },
  { id: 'tneb', name: 'Tamil Nadu Electricity Board (TNEB)' },
  { id: 'tatapower', name: 'Tata Power - Mumbai' },
  { id: 'tatapowerddl', name: 'Tata Power Delhi Distribution Limited' },
  { id: 'tssouthern', name: 'Telangana State Southern Power Distribution Co Ltd' },
  { id: 'tsnorthern', name: 'Telangana State Northern Power Distribution Co Ltd' },
  { id: 'tpcodl', name: 'TP Central Odisha Distribution Limited' },
  { id: 'tpnodl', name: 'TP Northern Odisha Distribution Limited' },
  { id: 'tpsodl', name: 'TP Southern Odisha Distribution Limited' },
  { id: 'tpwodl', name: 'TP Western Odisha Distribution Limited' },
  { id: 'uhbvn', name: 'Uttar Haryana Bijli Vitran Nigam (UHBVN)' },
  { id: 'upcl', name: 'Uttarakhand Power Corporation Ltd (UPCL)' },
  { id: 'wbsedcl', name: 'West Bengal State Electricity Distribution Co Ltd' },
];

type BillDetails = {
  amount: number;
  dueInDays: number;
  customerName: string;
  mobile: string;
  billDate: string;
  billDueDate: string;
};

const DEFAULT_BILL: BillDetails = {
  amount: 1380,
  dueInDays: 3,
  customerName: 'Vikrant Desai',
  mobile: '7008871234',
  billDate: '22-04-2025 | 12:05 AM',
  billDueDate: '25-04-2025',
};

const BILL_DATA: Record<string, BillDetails> = {
  jbvnl: DEFAULT_BILL,
  ugvcl: {
    amount: 2450,
    dueInDays: 5,
    customerName: 'Anil Patel',
    mobile: '9876543210',
    billDate: '18-04-2025 | 09:42 AM',
    billDueDate: '27-04-2025',
  },
  cesc: {
    amount: 980,
    dueInDays: 1,
    customerName: 'Sourav Banerjee',
    mobile: '9831098310',
    billDate: '20-04-2025 | 06:15 PM',
    billDueDate: '23-04-2025',
  },
  adani: {
    amount: 3210,
    dueInDays: 7,
    customerName: 'Priya Shah',
    mobile: '9920011223',
    billDate: '15-04-2025 | 11:30 AM',
    billDueDate: '29-04-2025',
  },
  bescom: {
    amount: 1750,
    dueInDays: 4,
    customerName: 'Karthik Rao',
    mobile: '9845098450',
    billDate: '19-04-2025 | 08:50 AM',
    billDueDate: '26-04-2025',
  },
  msedcl: {
    amount: 2100,
    dueInDays: 6,
    customerName: 'Rohit Deshmukh',
    mobile: '9890098900',
    billDate: '17-04-2025 | 03:20 PM',
    billDueDate: '28-04-2025',
  },
  tneb: {
    amount: 1480,
    dueInDays: 2,
    customerName: 'Lakshmi Iyer',
    mobile: '9444094440',
    billDate: '21-04-2025 | 10:10 AM',
    billDueDate: '24-04-2025',
  },
  kseb: {
    amount: 1620,
    dueInDays: 8,
    customerName: 'Anitha Menon',
    mobile: '9447094470',
    billDate: '14-04-2025 | 02:35 PM',
    billDueDate: '30-04-2025',
  },
};

const getBillFor = (providerId: string): BillDetails => BILL_DATA[providerId] ?? DEFAULT_BILL;

export default function ElectricityScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  const [selected, setSelected] = useState<Provider | null>(null);
  const [pickerVisible, setPickerVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [customerId, setCustomerId] = useState('');
  const [bill, setBill] = useState<BillDetails | null>(null);
  const searchRef = useRef<TextInput>(null);

  useEffect(() => {
    if (!pickerVisible) return;
    const t = setTimeout(() => searchRef.current?.focus(), 250);
    return () => clearTimeout(t);
  }, [pickerVisible]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PROVIDERS;
    return PROVIDERS.filter((p) => p.name.toLowerCase().includes(q));
  }, [query]);

  const closePicker = () => {
    setPickerVisible(false);
    setQuery('');
  };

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

      <Text style={[styles.title, { color: colors.text }]}>Electricity Bill</Text>

      <View style={[styles.card, { backgroundColor: colors.backgroundElement }]}>
        {!selected ? (
          <>
            <Text style={[styles.label, { color: colors.text }]}>Enter Your Provider Name</Text>
            <TouchableOpacity
              style={[styles.selectBox, { borderColor: '#E0E1E6' }]}
              onPress={() => setPickerVisible(true)}
              activeOpacity={0.7}
            >
              <Text
                style={[styles.selectText, { color: colors.textSecondary }]}
                numberOfLines={1}
              >
                Select Provider
              </Text>
              <Ionicons name="chevron-down" size={22} color={colors.textSecondary} />
            </TouchableOpacity>
          </>
        ) : bill ? (
          <>
            <View style={[styles.billProviderCard, { borderColor: '#E0E1E6' }]}>
              <Text style={[styles.billProviderName, { color: colors.text }]} numberOfLines={2}>
                {selected.name}
              </Text>
              <View style={styles.billProviderLogo}>
                <Ionicons name="flash" size={24} color="#DAA520" />
              </View>
            </View>

            <View style={[styles.amountRow, { backgroundColor: '#EFEFEF' }]}>
              <Text style={[styles.amountLabel, { color: colors.text }]}>Amount</Text>
              <View style={styles.dueBadge}>
                <Text style={styles.dueBadgeText}>
                  DUE IN {bill.dueInDays} {bill.dueInDays === 1 ? 'DAY' : 'DAYS'}
                </Text>
              </View>
              <Text style={[styles.amountValue, { color: colors.text }]}>{bill.amount}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: colors.text }]}>Customer Name</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>{bill.customerName}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: colors.text }]}>Mobile Number</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>{bill.mobile}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: colors.text }]}>Bill Date</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>{bill.billDate}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={[styles.detailLabel, { color: colors.text }]}>Bill Due Date</Text>
              <Text style={[styles.detailValue, { color: colors.text }]}>{bill.billDueDate}</Text>
            </View>

            <TouchableOpacity
              style={[styles.payBtn, { backgroundColor: '#5B9BD5' }]}
              activeOpacity={0.85}
              onPress={() =>
                router.push({
                  pathname: '/payment',
                  params: {
                    amount: String(bill.amount),
                    customerId,
                    service: 'Electricity',
                  },
                })
              }
            >
              <Text style={styles.payText}>Pay Now</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity
              style={[styles.providerCard, { backgroundColor: colors.backgroundSelected }]}
              onPress={() => setPickerVisible(true)}
              activeOpacity={0.8}
            >
              <View style={styles.providerCardLogo}>
                <Ionicons name="flash" size={28} color="#DAA520" />
              </View>
              <Text style={[styles.providerCardName, { color: colors.text }]}>
                {selected.name}
              </Text>
            </TouchableOpacity>

            <Text style={[styles.label, styles.customerLabel, { color: colors.text }]}>
              Enter Your Customer ID/ Account ID
            </Text>
            <TextInput
              value={customerId}
              onChangeText={setCustomerId}
              style={[styles.customerInput, { borderColor: '#E0E1E6', color: colors.text }]}
              keyboardType="default"
              autoCorrect={false}
              autoCapitalize="characters"
              returnKeyType="done"
            />

            <TouchableOpacity
              disabled={!customerId.trim()}
              onPress={() => setBill(getBillFor(selected.id))}
              style={[
                styles.continueBtn,
                { backgroundColor: customerId.trim() ? colors.primary : '#C7C7CC' },
              ]}
              activeOpacity={0.8}
            >
              <Text style={styles.continueText}>Continue</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {pickerVisible && (
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          pointerEvents="box-none"
        >
          <Pressable style={styles.overlayTouch} onPress={closePicker} />
          <View
            style={[styles.sheet, { backgroundColor: colors.backgroundElement }]}
            onStartShouldSetResponder={() => true}
          >
            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: colors.text }]}>Select Provider</Text>
              <TouchableOpacity onPress={closePicker}>
                <Ionicons name="close-circle" size={28} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <View style={[styles.searchBox, { borderColor: '#E0E1E6' }]}>
              <Ionicons name="search" size={20} color={colors.textSecondary} />
              <TextInput
                ref={searchRef}
                value={query}
                onChangeText={setQuery}
                placeholder="Search provider"
                placeholderTextColor={colors.textSecondary}
                style={[styles.searchInput, { color: colors.text }]}
                returnKeyType="search"
                autoCorrect={false}
                autoCapitalize="none"
              />
              {query.length > 0 && (
                <TouchableOpacity onPress={() => setQuery('')}>
                  <Ionicons name="close" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>

            <FlatList
              data={filtered}
              keyExtractor={(item) => item.id}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="on-drag"
              contentContainerStyle={filtered.length === 0 ? styles.emptyContainer : undefined}
              ListEmptyComponent={
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  No providers found
                </Text>
              }
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.providerRow}
                  onPress={() => {
                    setSelected(item);
                    setBill(null);
                    setCustomerId('');
                    closePicker();
                  }}
                >
                  <View style={styles.bullet} />
                  <Text style={[styles.providerName, { color: colors.text }]}>
                    {item.name}
                  </Text>
                  <View style={[styles.providerLogo, { backgroundColor: '#F2F2F4' }]}>
                    <Ionicons name="flash" size={20} color="#DAA520" />
                  </View>
                </TouchableOpacity>
              )}
              ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
          </View>
        </KeyboardAvoidingView>
      )}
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
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    paddingHorizontal: Spacing.four,
    marginTop: Spacing.four,
    marginBottom: Spacing.three,
  },
  card: {
    marginHorizontal: Spacing.four,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: Spacing.four,
    flex: 1,
  },
  label: { fontSize: 16, fontWeight: '600', marginBottom: Spacing.two },
  selectBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Spacing.three,
    paddingVertical: 14,
  },
  selectText: { fontSize: 16, flex: 1, marginRight: Spacing.two },

  providerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: 12,
    gap: Spacing.three,
  },
  providerCardLogo: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  providerCardName: { flex: 1, fontSize: 20, fontWeight: 'bold' },
  customerLabel: { marginTop: Spacing.four },
  customerInput: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Spacing.three,
    paddingVertical: 14,
    fontSize: 16,
    marginTop: Spacing.two,
  },
  continueBtn: {
    marginTop: Spacing.four,
    alignSelf: 'center',
    paddingVertical: 14,
    paddingHorizontal: 56,
    borderRadius: 12,
  },
  continueText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },

  billProviderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    gap: Spacing.two,
  },
  billProviderName: { flex: 1, fontSize: 18, fontWeight: '600' },
  billProviderLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E1E6',
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: 14,
    borderRadius: 4,
    marginTop: Spacing.three,
    gap: Spacing.two,
  },
  amountLabel: { fontSize: 18, fontWeight: 'bold', flex: 1 },
  dueBadge: {
    backgroundColor: '#FFE066',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  dueBadgeText: { fontSize: 11, fontWeight: 'bold', color: '#000' },
  amountValue: { fontSize: 22, fontWeight: 'bold', marginLeft: Spacing.two },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  detailLabel: { fontSize: 16, fontWeight: '600' },
  detailValue: { fontSize: 15 },
  payBtn: {
    marginTop: Spacing.four,
    alignSelf: 'center',
    paddingVertical: 14,
    paddingHorizontal: 64,
    borderRadius: 12,
  },
  payText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },

  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
  },
  overlayTouch: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '80%',
    paddingTop: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.four,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  sheetTitle: { fontSize: 20, fontWeight: 'bold' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: Spacing.three,
    paddingVertical: 8,
    marginBottom: Spacing.three,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 16, paddingVertical: 4 },

  providerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#60646C',
  },
  providerName: { flex: 1, fontSize: 15, fontWeight: '500' },
  providerLogo: {
    width: 36,
    height: 36,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  separator: { height: 1, backgroundColor: '#F0E9E6' },
  emptyContainer: { paddingVertical: Spacing.five, alignItems: 'center' },
  emptyText: { fontSize: 14 },
});
