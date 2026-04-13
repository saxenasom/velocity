import { ScrollView, View, Text } from 'react-native';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { IconSymbol } from '@/components/ui/icon-symbol';
import Header from '../../components/Header';
import { theme } from '../../theme';

export default function Wallet() {
  return (
    <ScrollView style={{ backgroundColor: theme.colors.background }}>
      <Header variant="title" title="Wallet" />

      <View style={{ padding: 20 }}>
        {/* BALANCE */}
        <Text
          style={{
            fontSize: 14,
            fontFamily: theme.typography.fontFamily.bold,
            color: theme.colors.primary,
            marginTop: -10,
          }}
        >
          Total Balance
        </Text>

        <Text
          style={{
            fontSize: 42,
            fontFamily: theme.typography.fontFamily.extraBold,
            marginTop: -10,
          }}
        >
          $1,248.50
        </Text>
        <Text
          style={{
            fontSize: 14,
            fontFamily: theme.typography.fontFamily.regular,
            marginTop: -12,
            color: theme.colors.textMuted,
          }}
        >
          Seamlessly pay for rides with one tap.
        </Text>

        {/* ACTION ROW */}
        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.addFundsButton}>
            <LinearGradient
              colors={['#059669', '#10b981']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.addFundsGradient}
            >
              <Text style={styles.addFundsText}>Add Funds</Text>
              <IconSymbol name="add-circle" size={24} color="#ffffff" />
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.exportButton}>
            <IconSymbol name="export-notes" size={24} color="#191c1d" />
          </TouchableOpacity>
        </View>

        {/* Payment Card */}
        <View style={styles.cardSection}>
          <View style={styles.paymentCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.cardLabel}>PREFERRED METHOD</Text>
                <Text style={styles.cardTitle}>Priority Visa</Text>
              </View>
              <IconSymbol name="contactless" size={40} color="#10b981" />
            </View>
            <View style={styles.cardFooter}>
              <View style={styles.cardDetails}>
                <Text style={styles.cardNumber}>•••• •••• •••• 8892</Text>
                <View style={styles.cardInfo}>
                  <View style={styles.cardInfoItem}>
                    <Text style={styles.cardInfoLabel}>EXPIRES</Text>
                    <Text style={styles.cardInfoValue}>12/26</Text>
                  </View>
                  <View style={styles.cardInfoItem}>
                    <Text style={styles.cardInfoLabel}>CVV</Text>
                    <Text style={styles.cardInfoValue}>***</Text>
                  </View>
                </View>
              </View>
              <View style={styles.cardBrand}>
                <Text style={styles.cardBrandText}>VISA</Text>
              </View>
            </View>
          </View>

          {/* Quick Stats */}
          <View style={styles.manageCard}>
            <View style={styles.manageIcon}>
              <IconSymbol name="credit-card" size={24} color="#10b981" />
            </View>
            <View>
              <Text style={styles.manageTitle}>Manage Cards</Text>
              <Text style={styles.manageSubtitle}>3 saved methods active</Text>
            </View>
          </View>

          <View style={styles.pointsCard}>
            <View style={styles.pointsIcon}>
              <IconSymbol
                name="stars"
                size={24}
                color="#10b981"
                weight="fill"
              />
            </View>
            <View>
              <Text style={styles.pointsTitle}>4,200 Velocity Points</Text>
              <Text style={styles.pointsSubtitle}>
                Equivalent to $42.00 in rides
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: {
    marginBottom: 32,
  },
  heroLeft: {
    gap: 12,
  },
  heroLabel: {
    fontSize: 14,
    fontFamily: theme.typography.fontFamily.bold,
    color: theme.colors.primary,
  },
  heroAmount: {
    fontSize: 56,
    fontWeight: '800',
    letterSpacing: -2,
    marginTop: -8,
  },
  heroDescription: {
    fontSize: 16,
    lineHeight: 24,
    color: '#434656',
    maxWidth: '90%',
  },
  actions: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 20,
    marginBottom: 32,
  },
  addFundsButton: {
    flex: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  addFundsGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 24,
    paddingHorizontal: 32,
  },
  addFundsText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  exportButton: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#c3c5d920',
    paddingVertical: 24,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardSection: {
    gap: 24,
  },
  paymentCard: {
    backgroundColor: '#ffffff',
    borderRadius: 32,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 24,
    elevation: 2,
    minHeight: 240,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  cardLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#43465660',
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 24,
    fontFamily: theme.typography.fontFamily.bold,
  },
  cardFooter: {
    position: 'relative',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardDetails: {
    gap: 16,
  },
  cardNumber: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0,
    fontFamily: 'monospace',
  },
  cardInfo: {
    flexDirection: 'row',
    gap: 32,
  },
  cardInfoItem: {
    gap: 4,
  },
  cardInfoLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#43465640',
  },
  cardInfoValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  cardBrand: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 64,
    height: 40,
    backgroundColor: '#e7e8e9',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBrandText: {
    fontSize: 14,
    fontWeight: '900',
    fontStyle: 'italic',
    color: '#434656',
  },
  manageCard: {
    backgroundColor: '#f3f4f5',
    borderRadius: 32,
    padding: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  manageIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  manageTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  manageSubtitle: {
    fontSize: 14,
    color: '#434656',
    marginTop: 2,
  },
  pointsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 32,
    padding: 32,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderWidth: 1,
    borderColor: '#c3c5d910',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 2,
    elevation: 1,
  },
  pointsIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#10b98110',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pointsTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  pointsSubtitle: {
    fontSize: 14,
    color: '#434656',
    marginTop: 2,
  },
});
