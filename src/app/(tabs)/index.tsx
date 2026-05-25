import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors, Spacing } from '@/constants/theme';

const MONEY_TRANSFERS = [
  { id: 'scan', title: 'Scan & Pay', icon: 'qr-code-outline', color: '#8A2BE2' },
  { id: 'contact', title: 'To Contact', icon: 'person-add-outline', color: '#008080' },
  { id: 'bank', title: 'To Bank/UPI', icon: 'business-outline', color: '#FF8C00' },
  { id: 'balance', title: 'Check Balance', icon: 'wallet-outline', color: '#4682B4' },
];

const RECHARGES = [
  { id: 'mobile', title: 'Mobile', icon: 'phone-portrait-outline', color: '#20B2AA' },
  { id: 'electricity', title: 'Electricity', icon: 'flash-outline', color: '#DAA520' },
  { id: 'dth', title: 'DTH / Cable', icon: 'tv-outline', color: '#CD5C5C' },
  { id: 'all_services', title: 'All Services', icon: 'grid', color: '#3F51B5' },
];

const ALL_SERVICES_LIST = [
  { title: 'Broadband', icon: 'wifi-outline', color: '#3b5998' },
  { title: 'Cable TV', icon: 'tv-outline', color: '#e95950' },
  { title: 'Clubs', icon: 'people-outline', color: '#8a3ab9' },
  { title: 'Credit Card', icon: 'card-outline', color: '#4c68d7' },
  { title: 'DTH', icon: 'desktop-outline', color: '#cd486b' },
  { title: 'Education', icon: 'school-outline', color: '#fbad50' },
  { title: 'E-Challan', icon: 'document-text-outline', color: '#bc2a8d' },
  { title: 'FasTag', icon: 'car-outline', color: '#e95950' },
  { title: 'Gas', icon: 'flame-outline', color: '#fccc63' },
  { title: 'Health Ins.', icon: 'medkit-outline', color: '#8a3ab9' },
  { title: 'Hospital', icon: 'medical-outline', color: '#4c68d7' },
  { title: 'Housing', icon: 'home-outline', color: '#cd486b' },
  { title: 'Insurance', icon: 'shield-checkmark-outline', color: '#fbad50' },
  { title: 'Landline', icon: 'call-outline', color: '#bc2a8d' },
  { title: 'Life Ins.', icon: 'heart-outline', color: '#e95950' },
  { title: 'Loan Repay', icon: 'cash-outline', color: '#fccc63' },
  { title: 'LPG Gas', icon: 'flame-outline', color: '#8a3ab9' },
  { title: 'Mobile Post', icon: 'phone-portrait-outline', color: '#4c68d7' },
  { title: 'Mobile Pre', icon: 'phone-portrait-outline', color: '#cd486b' },
  { title: 'Municipal', icon: 'business-outline', color: '#fbad50' },
  { title: 'Muni Taxes', icon: 'receipt-outline', color: '#bc2a8d' },
  { title: 'Deposit', icon: 'save-outline', color: '#e95950' },
  { title: 'Electricity', icon: 'flash-outline', color: '#fccc63' },
  { title: 'Rental', icon: 'key-outline', color: '#8a3ab9' },
  { title: 'Subscribe', icon: 'calendar-outline', color: '#4c68d7' },
  { title: 'Water', icon: 'water-outline', color: '#00BFFF' },
  { title: 'NCMC', icon: 'card-outline', color: '#cd486b' },
  { title: 'NPS', icon: 'hourglass-outline', color: '#fbad50' },
  { title: 'Prepaid Mtr', icon: 'speedometer-outline', color: '#bc2a8d' },
];

export default function HomeScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];
  const [allServicesVisible, setAllServicesVisible] = useState(false);

  const renderServiceItem = (item: any, primaryColor?: boolean) => (
    <TouchableOpacity 
      key={item.id} 
      style={styles.serviceItem}
      onPress={() => {
        if (item.id === 'all_services') setAllServicesVisible(true);
        else if (item.id === 'electricity') router.push('/electricity');
      }}
    >
      <View style={[styles.iconCircle, { backgroundColor: primaryColor ? colors.primary : colors.backgroundElement }]}>
        <Ionicons name={item.icon} size={28} color={primaryColor ? '#FFFFFF' : item.color} />
      </View>
      <Text style={[styles.serviceTitle, { color: colors.text }]} numberOfLines={2}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="people-circle" size={40} color={colors.textSecondary} />
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <TouchableOpacity style={[styles.referButton, { borderColor: colors.primary }]}>
            <Text style={[styles.referText, { color: colors.primary }]}>Refer & Earn</Text>
          </TouchableOpacity>

          <View style={[styles.coinsContainer, { backgroundColor: colors.backgroundElement }]}>
            <View style={styles.coinIcon}>
              <Ionicons name="star" size={12} color="#FFFFFF" />
            </View>
            <Text style={[styles.coinsAmount, { color: colors.text }]}>100</Text>
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={[styles.banner, { backgroundColor: colors.primary }]}>
          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerTitle}>Activate UPI Lite</Text>
            <Text style={styles.bannerSub}>Pin-less payments up to ₹500</Text>
          </View>
          <TouchableOpacity style={styles.bannerBtn}>
            <Text style={[styles.bannerBtnText, { color: colors.primary }]}>Activate</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Transfer Money</Text>
          <View style={styles.grid}>
            {MONEY_TRANSFERS.map((item) => renderServiceItem(item))}
          </View>
        </View>

        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Recharge & Pay Bills</Text>
          <View style={styles.grid}>
            {RECHARGES.map((item) => renderServiceItem(item, item.id === 'all_services'))}
          </View>
        </View>
      </ScrollView>

      {/* All Services Bottom Sheet Modal */}
      <Modal
        visible={allServicesVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setAllServicesVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.bottomSheet, { backgroundColor: colors.backgroundElement }]}>
            <View style={styles.sheetHeader}>
              <Text style={[styles.sheetTitle, { color: colors.text }]}>All Services</Text>
              <TouchableOpacity onPress={() => setAllServicesVisible(false)}>
                <Ionicons name="close-circle" size={32} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.sheetScroll}>
              <View style={styles.allServicesGrid}>
                {(() => {
                  const items = [...ALL_SERVICES_LIST];
                  while (items.length % 4 !== 0) {
                    items.push({ empty: true } as any);
                  }
                  return items.map((srv, idx) => {
                    if ((srv as any).empty) {
                      return <View key={`empty-${idx}`} style={{ width: '23%' }} />;
                    }
                    return (
                      <TouchableOpacity
                        key={idx}
                        style={[styles.allServiceBox, { backgroundColor: colors.background }]}
                        onPress={() => {
                          if (srv.title === 'Electricity') {
                            setAllServicesVisible(false);
                            router.push('/electricity');
                          }
                        }}
                      >
                        <Ionicons name={srv.icon as any} size={32} color={srv.color} style={{ marginBottom: 4 }} />
                        <Text style={[styles.allServiceText, { color: colors.text }]} numberOfLines={2}>
                          {srv.title}
                        </Text>
                      </TouchableOpacity>
                    );
                  });
                })()}
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.two,
  },
  profileButton: { justifyContent: 'center', alignItems: 'center' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: Spacing.two },
  referButton: { borderWidth: 1.5, paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  referText: { fontSize: 13, fontWeight: 'bold' },
  coinsContainer: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 20, gap: 6 },
  coinIcon: { width: 20, height: 20, borderRadius: 10, backgroundColor: '#FFD700', justifyContent: 'center', alignItems: 'center' },
  coinsAmount: { fontSize: 14, fontWeight: 'bold' },
  scrollContent: { padding: Spacing.four, paddingBottom: Spacing.six },
  banner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: Spacing.four, borderRadius: 16, marginBottom: Spacing.five },
  bannerTextContainer: { flex: 1 },
  bannerTitle: { color: '#FFF', fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  bannerSub: { color: 'rgba(255, 255, 255, 0.8)', fontSize: 13 },
  bannerBtn: { backgroundColor: '#FFF', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20 },
  bannerBtnText: { fontWeight: 'bold', fontSize: 14 },
  sectionContainer: { marginBottom: Spacing.five },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: Spacing.three },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  serviceItem: { width: '23%', alignItems: 'center', marginBottom: Spacing.three },
  iconCircle: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center', marginBottom: Spacing.one },
  serviceTitle: { fontSize: 12, textAlign: 'center', fontWeight: '500' },

  /* Modal Styles */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  bottomSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '85%',
    paddingTop: Spacing.four,
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    marginBottom: Spacing.three,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  sheetScroll: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.six,
  },
  allServicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
  allServiceBox: {
    width: '23%', 
    aspectRatio: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E1E6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  allServiceText: {
    fontSize: 10,
    textAlign: 'center',
    fontWeight: '600',
  },
});
