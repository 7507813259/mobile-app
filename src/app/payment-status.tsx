import React, { useEffect, useState } from 'react';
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

type Status = 'pending' | 'success' | 'failed';

const formatNow = () => {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const dd = pad(d.getDate());
  const mm = pad(d.getMonth() + 1);
  const yyyy = d.getFullYear();
  let h = d.getHours();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  const min = pad(d.getMinutes());
  return { date: `${dd}-${mm}-${yyyy}`, time: `${h}:${min} ${ampm}` };
};

const randomTxnId = () => 'yashpy' + Math.floor(Math.random() * 900000 + 100000);

export default function PaymentStatusScreen() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  const {
    amount = '0',
    customerId = '',
    service = 'Electricity',
  } = useLocalSearchParams<{ amount?: string; customerId?: string; service?: string }>();

  const [status, setStatus] = useState<Status>('pending');
  const [showDetails, setShowDetails] = useState(false);
  const [meta] = useState(() => ({
    txnId: randomTxnId(),
    ...formatNow(),
  }));

  useEffect(() => {
    const delay = 1500 + Math.floor(Math.random() * 1000);
    const t = setTimeout(() => {
      setStatus(Math.random() < 0.7 ? 'success' : 'failed');
    }, delay);
    return () => clearTimeout(t);
  }, []);

  const retry = () => {
    setStatus('pending');
    setShowDetails(false);
    setTimeout(() => {
      setStatus(Math.random() < 0.7 ? 'success' : 'failed');
    }, 1500 + Math.floor(Math.random() * 1000));
  };

  if (showDetails) {
    return <DetailsView amount={amount} customerId={customerId} service={service} meta={meta} colors={colors} />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <View style={styles.bharatBadge}>
          <Text style={styles.bharatBadgeB}>B</Text>
          <Text style={styles.bharatBadgeText}>ASSURED</Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {status === 'pending' && <PendingView />}
        {status === 'success' && (
          <SuccessView
            amount={amount}
            customerId={customerId}
            meta={meta}
            colors={colors}
            onViewDetails={() => setShowDetails(true)}
          />
        )}
        {status === 'failed' && <FailedView onRetry={retry} />}

        <StepsList status={status} />

        {status === 'pending' && (
          <TouchableOpacity
            style={[styles.actionBtn, { backgroundColor: '#5B9BD5' }]}
            onPress={() => router.replace('/(tabs)')}
            activeOpacity={0.85}
          >
            <Text style={styles.actionBtnText}>Exit</Text>
          </TouchableOpacity>
        )}

        {status === 'failed' && (
          <View style={styles.failedActions}>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: '#3F77BD' }]}
              onPress={retry}
              activeOpacity={0.85}
            >
              <Text style={styles.actionBtnText}>Retry Payment</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.complaintBtn} activeOpacity={0.85}>
              <Text style={styles.complaintText}>RAISE A COMPLAINT</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function PendingView() {
  return (
    <View style={styles.statusBlock}>
      <View style={[styles.statusCircle, { backgroundColor: '#F2A03D' }]}>
        <Ionicons name="time" size={56} color="#FFFFFF" />
      </View>
      <Text style={styles.statusTitle}>Payment Pending</Text>
    </View>
  );
}

function FailedView({ onRetry: _onRetry }: { onRetry: () => void }) {
  return (
    <View style={styles.statusBlock}>
      <View style={[styles.statusCircle, styles.statusCircleFailed]}>
        <Ionicons name="close" size={56} color="#FFFFFF" />
      </View>
      <Text style={styles.statusTitle}>Payment Failed</Text>
      <Text style={styles.statusSub}>
        If Money was deducted from your bank{'\n'}account. It will be refunded within 5-7 business{'\n'}days.
      </Text>
    </View>
  );
}

function SuccessView({
  amount,
  customerId,
  meta,
  colors,
  onViewDetails,
}: {
  amount: string;
  customerId: string;
  meta: { txnId: string; date: string; time: string };
  colors: typeof Colors.light;
  onViewDetails: () => void;
}) {
  return (
    <View style={styles.successBlock}>
      <View style={[styles.statusCircle, { backgroundColor: '#4CAF50' }]}>
        <Ionicons name="checkmark" size={56} color="#FFFFFF" />
      </View>
      <Text style={styles.statusTitle}>Payment Successful</Text>

      <View style={[styles.receiptCard, { borderColor: '#E0E1E6' }]}>
        <View style={[styles.receiptRow, { backgroundColor: '#EFEFEF' }]}>
          <Text style={styles.receiptLabel}>Amount</Text>
          <Text style={styles.receiptAmount}>{amount}</Text>
        </View>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Account Number</Text>
          <Text style={styles.receiptValue}>{customerId || 'XXXXXXXXXX'}</Text>
        </View>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>B Connect Txn id</Text>
          <Text style={styles.receiptValue}>{meta.txnId}</Text>
        </View>
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Completed On</Text>
          <Text style={styles.receiptValue}>{meta.date} at {meta.time}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.detailsBtn, { backgroundColor: '#5B9BD5' }]}
        activeOpacity={0.85}
        onPress={onViewDetails}
      >
        <Text style={styles.detailsBtnText}>View Transaction Detaails</Text>
      </TouchableOpacity>
    </View>
  );
}

function StepsList({ status }: { status: Status }) {
  const startedDone = true;
  const middleDone = status !== 'pending';
  const middleFailed = status === 'failed';
  const lastDone = false;

  return (
    <View style={styles.steps}>
      <StepRow
        icon="checkmark-circle"
        iconColor="#4CAF50"
        iconBg="#E8F5E9"
        text="Payment Started By User"
        active={startedDone}
      />
      <StepRow
        icon={middleFailed ? 'close-circle' : middleDone ? 'checkmark-circle' : 'time'}
        iconColor={middleFailed ? '#FFFFFF' : middleDone ? '#FFFFFF' : '#F2A03D'}
        iconBg={middleFailed ? '#E66' : middleDone ? '#4CAF50' : '#FFE9CB'}
        text={middleFailed ? 'Payment Failed' : middleDone ? 'Payment Complete' : 'Waiting For Payment To Complete'}
        active={true}
      />
      <StepRow
        icon="hourglass"
        iconColor="#8A6B3D"
        iconBg="#E0D7C8"
        text="Waiting For Biller To Accept Payment"
        active={lastDone}
        dim
      />
    </View>
  );
}

function StepRow({
  icon,
  iconColor,
  iconBg,
  text,
  active,
  dim,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  text: string;
  active: boolean;
  dim?: boolean;
}) {
  return (
    <View style={styles.stepRow}>
      <View style={[styles.stepIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={20} color={iconColor} />
      </View>
      <Text style={[styles.stepText, dim && styles.stepTextDim, active && !dim && styles.stepTextActive]}>
        {text}
      </Text>
    </View>
  );
}

function DetailsView({
  amount,
  customerId,
  service,
  meta,
  colors,
}: {
  amount: string;
  customerId: string;
  service: string;
  meta: { txnId: string; date: string; time: string };
  colors: typeof Colors.light;
}) {
  const maskedMobile = 'XXXXXXXXXX';
  const billNumber = 'XXXX';
  const refId = 'XXXX';
  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.headerRow}>
        <View style={styles.bharatBadge}>
          <Text style={styles.bharatBadgeB}>B</Text>
          <Text style={styles.bharatBadgeText}>ASSURED</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.detailsScroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.detailsTitle}>Transaction Successful</Text>
        <Text style={styles.detailsSub}>
          Thank you. We have received your payment request.{'\n'}Transaction Reference ID for queries for the below.
        </Text>

        <Text style={styles.detailsHeading}>Transaction Details</Text>

        <DetailLine label="Name Of The Biller" value={service} />
        <DetailLine label="Mobile Number." value={maskedMobile} />
        <DetailLine label="Bill Number" value={billNumber} />
        <DetailLine label="Bill Date" value={meta.date} />
        <DetailLine label="Bill Due Date" value={meta.date} />
        <DetailLine label="Transaction Reference ID" value={refId} />
        <DetailLine label="Registered Mobile Number" value={maskedMobile} />
        <DetailLine label="Bill Amount" value={amount} />
        <DetailLine label="Customer Convenience Fee" value="0.00" />
        <DetailLine label="Total Amount" value={amount} />
        <DetailLine label="Transaction Date And Time" value={`${meta.date} at ${meta.time}`} />
        <DetailLine label="B Connect Txn id" value={meta.txnId} />
        <DetailLine label="Status" value="Paid" valueStyle={{ color: '#2E7D32', fontWeight: 'bold' }} />

        <View style={styles.detailsFooter}>
          <TouchableOpacity style={styles.outlineBtn} activeOpacity={0.85}>
            <Text style={styles.outlineBtnText}>Print</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.outlineBtn}
            activeOpacity={0.85}
            onPress={() => router.replace('/(tabs)')}
          >
            <Text style={styles.outlineBtnText}>Make Another Payment</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.outlineBtn}
            activeOpacity={0.85}
            onPress={() => router.replace('/(tabs)')}
          >
            <Text style={styles.outlineBtnText}>OK</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function DetailLine({
  label,
  value,
  valueStyle,
}: {
  label: string;
  value: string;
  valueStyle?: object;
}) {
  return (
    <View style={styles.detailLine}>
      <Text style={styles.detailLineLabel}>{label}</Text>
      <Text style={[styles.detailLineValue, valueStyle]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
  },
  bharatBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#3F51B5',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    gap: 4,
  },
  bharatBadgeB: { color: '#3F51B5', fontWeight: 'bold', fontSize: 16 },
  bharatBadgeText: { color: '#FF7A1A', fontWeight: 'bold', fontSize: 12 },

  scrollContent: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    paddingBottom: Spacing.six,
  },

  statusBlock: { alignItems: 'center', marginBottom: Spacing.five },
  successBlock: { alignItems: 'center', marginBottom: Spacing.three },
  statusCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.two,
  },
  statusCircleFailed: {
    backgroundColor: '#E66',
    borderWidth: 2,
    borderColor: '#000',
  },
  statusTitle: { fontSize: 20, fontWeight: 'bold', color: '#000', marginTop: 4 },
  statusSub: {
    fontSize: 14,
    color: '#60646C',
    textAlign: 'center',
    marginTop: Spacing.two,
    lineHeight: 20,
  },

  receiptCard: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 6,
    marginTop: Spacing.three,
    overflow: 'hidden',
  },
  receiptRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: 12,
  },
  receiptLabel: { fontSize: 15, fontWeight: '600' },
  receiptValue: { fontSize: 15 },
  receiptAmount: { fontSize: 20, fontWeight: 'bold' },

  detailsBtn: {
    marginTop: Spacing.four,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
  },
  detailsBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },

  steps: { marginTop: Spacing.five, gap: Spacing.three },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  stepIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepText: { fontSize: 15, fontWeight: '600', color: '#000' },
  stepTextActive: { color: '#000' },
  stepTextDim: { color: '#9AA0A6', fontWeight: '500' },

  actionBtn: {
    alignSelf: 'center',
    marginTop: Spacing.four,
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 8,
  },
  actionBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  failedActions: { alignItems: 'center', marginTop: Spacing.three },
  complaintBtn: {
    marginTop: Spacing.two,
    backgroundColor: '#E97A6D',
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 4,
  },
  complaintText: { color: '#FFFFFF', fontSize: 14, fontWeight: 'bold', letterSpacing: 0.5 },

  detailsScroll: {
    paddingHorizontal: Spacing.four,
    paddingBottom: Spacing.six,
  },
  detailsTitle: { fontSize: 22, fontWeight: 'bold', color: '#000', marginTop: Spacing.three },
  detailsSub: { fontSize: 13, color: '#60646C', marginTop: 6, lineHeight: 18 },
  detailsHeading: { fontSize: 18, fontWeight: 'bold', marginTop: Spacing.four, marginBottom: Spacing.two },
  detailLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E9E6',
  },
  detailLineLabel: { fontSize: 14, color: '#000', flex: 1 },
  detailLineValue: { fontSize: 14, color: '#000', fontWeight: '500' },

  detailsFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.four,
    gap: Spacing.two,
  },
  outlineBtn: {
    borderWidth: 1.5,
    borderColor: '#3F77BD',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    flexShrink: 1,
  },
  outlineBtnText: { color: '#3F77BD', fontSize: 14, fontWeight: 'bold' },
});
