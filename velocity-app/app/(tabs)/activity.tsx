import { ScrollView, View, StyleSheet, Text } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../../components/Header';
import { theme } from '../../theme';
import ActivityItem from '../../components/ActivityItem';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function Activity() {
  return (
    <ScrollView style={{ backgroundColor: theme.colors.background }}>
      <Header variant="title" title="Activity" />

      <View style={{ padding: 20 }}>
        {/* SUMMARY CARD */}
        <LinearGradient
          colors={['#052e26', '#064e3b']}
          style={{
            borderRadius: 28,
            padding: 24,
            marginBottom: 24,
          }}
        >
          <Text
            style={{
              color: '#CDCAD8',
              fontFamily: theme.typography.fontFamily.bold,
              fontSize: 14,
            }}
          >
            MONTHLY SPEND
          </Text>

          <Text
            style={{
              fontSize: 36,
              color: '#fff',
              fontFamily: theme.typography.fontFamily.extraBold,
              marginTop: -10,
            }}
          >
            $342.50
          </Text>

          <View style={styles.summaryStats}>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>TRIPS</Text>
              <Text style={styles.statValue}>24</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statLabel}>SAVED</Text>
              <Text style={[styles.statValue, styles.savedAmount]}>$12.40</Text>
            </View>
          </View>
        </LinearGradient>

        {/* FILTER PILLS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 20 }}
        >
          {['All', 'Rides', 'Top-ups', 'Rewards'].map((item, i) => (
            <TouchableOpacity
              key={item}
              style={{
                paddingHorizontal: 18,
                paddingVertical: 8,
                borderRadius: 999,
                marginRight: 10,
                backgroundColor: i === 0 ? '#ffffff' : theme.colors.surfaceLow,
              }}
            >
              <Text
                style={{
                  fontFamily:
                    i === 0
                      ? theme.typography.fontFamily.bold
                      : theme.typography.fontFamily.regular,
                  color:
                    i === 0 ? theme.colors.primary : theme.colors.textMuted,
                }}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* THIS WEEK */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 24,
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontFamily: theme.typography.fontFamily.bold,
            }}
          >
            This Week
          </Text>
          <Text
            style={{
              fontSize: 10,
              fontFamily: theme.typography.fontFamily.regular,
              letterSpacing: 2,
              color: '#737688',
            }}
          >
            3 ITEMS
          </Text>
        </View>

        <ActivityItem
          title="Downtown Central"
          subtitle="Oct 24 • Velocity X"
          amount="$24.50"
          status="Completed"
          icon="directions-car"
        />
        <ActivityItem
          title="Wallet Top-up"
          subtitle="Oct 22 • Visa"
          amount="$50.00"
          status="Success"
          icon="account-balance-wallet"
        />
        <ActivityItem
          title="International Airport"
          subtitle="Oct 20 • 18:45 • Flux Eco"
          amount="$42.00"
          status="Completed"
          icon="directions-car"
        />

        {/* Last Month Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Last Month</Text>
            <Text style={styles.sectionCount}>12 ITEMS</Text>
          </View>

          <View style={styles.tripList}>
            <TripItem
              icon="commute"
              iconColor="#737688"
              iconBg="#e7e8e9"
              title="The North Plaza"
              subtitle="Sep 24 • 11:30 • Velocity X"
              amount="$18.20"
              status="Completed"
              statusColor="#16a34a"
            />
            <TripItem
              icon="cancel"
              iconColor="#ba1a1a"
              iconBg="#ffdad620"
              title="Westside Mall"
              subtitle="Sep 22 • 19:10 • Flux Eco"
              amount="$0.00"
              status="Cancelled"
              statusColor="#ba1a1a"
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function TripItem({
  icon,
  iconColor,
  iconBg,
  title,
  subtitle,
  amount,
  status,
  statusColor,
}: any) {
  return (
    <View style={styles.tripItem}>
      <View style={styles.tripLeft}>
        <View style={[styles.tripIcon, { backgroundColor: iconBg }]}>
          <IconSymbol name={icon as any} size={24} color={iconColor} />
        </View>
        <View>
          <Text style={styles.tripTitle}>{title}</Text>
          <Text style={styles.tripSubtitle}>{subtitle}</Text>
        </View>
      </View>
      <View style={styles.tripRight}>
        <Text style={styles.tripAmount}>{amount}</Text>
        <Text style={[styles.tripStatus, { color: statusColor }]}>
          {status}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryStats: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 8,
  },
  statCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.7,
    color: '#ffffff',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  savedAmount: {
    color: '#4ade80',
  },
  section: {
    marginBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: theme.typography.fontFamily.bold,
  },
  sectionCount: {
    fontSize: 10,
    fontFamily: theme.typography.fontFamily.regular,
    letterSpacing: 2,
    color: '#737688',
  },
  tripList: {
    gap: 4,
  },
  tripItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
  },
  tripLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  tripIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripTitle: {
    fontFamily: theme.typography.fontFamily.bold,
  },
  tripSubtitle: {
    fontSize: 12,
    color: '#434656',
    marginTop: 2,
  },
  tripRight: {
    alignItems: 'flex-end',
  },
  tripAmount: {
    fontFamily: theme.typography.fontFamily.bold,
  },
  tripStatus: {
    fontSize: 10,
    marginTop: 2,
  },
});
