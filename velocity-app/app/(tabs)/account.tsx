import React, { useState } from 'react';
import { StyleSheet, Switch } from 'react-native';
import { ScrollView, View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Header from '../../components/Header';
import { IconSymbol } from '@/components/ui/icon-symbol';
import SettingsItem from '../../components/SettingsItem';
import { theme } from '../../theme';

export default function Account() {
  return (
    <ScrollView style={{ backgroundColor: theme.colors.background }}>
      <Header variant="brand" />

      <View style={{ padding: 20 }}>
        {/* PROFILE HERO */}
        <Text style={{ color: theme.colors.primary, fontWeight: '700' }}>
          PREMIUM MEMBER
        </Text>

        <Text
          style={{
            fontSize: 36,
            fontFamily: theme.typography.fontFamily.extraBold,
            lineHeight: 40,
          }}
        >
          Alexander{'\n'}Fischer
        </Text>

        <Text style={{ color: theme.colors.textMuted, marginTop: 6 }}>
          ⭐ 4.98 Rating • Since 2021
        </Text>

        {/* STATS */}
        <View style={{ flexDirection: 'row', gap: 12, marginTop: 20 }}>
          <View
            style={{
              flex: 1,
              backgroundColor: '#fff',
              padding: 16,
              borderRadius: 20,
            }}
          >
            <Text style={{ fontSize: 10, color: theme.colors.textMuted }}>
              TOTAL RIDES
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontFamily: theme.typography.fontFamily.extraBold,
              }}
            >
              1,284
            </Text>
          </View>

          <LinearGradient
            colors={['#059669', '#10B981']}
            style={{
              flex: 1,
              padding: 16,
              borderRadius: 20,
            }}
          >
            <Text style={{ fontSize: 10, color: '#fff', opacity: 0.8 }}>
              VELOCITY POINTS
            </Text>
            <Text
              style={{
                fontSize: 22,
                fontFamily: theme.typography.fontFamily.extraBold,
                color: '#fff',
              }}
            >
              4,850
            </Text>
          </LinearGradient>
        </View>

        {/* ACCOUNT SETTINGS */}
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 24,
            padding: 20,
            marginTop: 24,
          }}
        >
          <Text
            style={{
              fontFamily: theme.typography.fontFamily.extraBold,
              marginBottom: 10,
            }}
          >
            Account Settings
          </Text>

          <SettingsItem
            icon="person"
            title="Personal Information"
            subtitle="Name, email, phone"
          />

          <SettingsItem
            icon="payment"
            title="Payments & Payouts"
            subtitle="Cards & wallets"
          />

          <SettingsItem
            icon="local-offer"
            title="Promotions"
            subtitle="Offers & rewards"
          />

          <SettingsItem
            icon="verified-user"
            title="Safety"
            subtitle="Emergency tools"
          />

          <SettingsItem icon="help" title="Support" subtitle="Help center" />
        </View>

        {/* PROMO CARD */}
        <LinearGradient
          colors={['#059669', '#10B981']}
          style={{
            borderRadius: 24,
            padding: 20,
            marginTop: 20,
            marginBottom: 20,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontFamily: theme.typography.fontFamily.extraBold,
              color: '#fff',
            }}
          >
            Upgrade to Titanium
          </Text>

          <Text style={{ color: '#fff', opacity: 0.8, marginTop: 6 }}>
            Unlock premium perks & zero wait times
          </Text>

          <View
            style={{
              backgroundColor: '#fff',
              padding: 12,
              borderRadius: 12,
              marginTop: 16,
              alignSelf: 'flex-start',
            }}
          >
            <Text style={{ color: theme.colors.primary, fontWeight: '700' }}>
              Learn More
            </Text>
          </View>
        </LinearGradient>

        {/* Preferences */}
        <View style={styles.preferences}>
          <Text style={styles.preferencesTitle}>Preferences</Text>
          <View style={styles.preferencesList}>
            <PreferenceItem
              icon="distance"
              label="Unit System"
              value="Metric (km)"
            />
            <PreferenceItem
              icon="language"
              label="App Language"
              value="English (US)"
            />
            <PreferenceItem
              icon="accessible"
              label="Accessibility Mode"
              toggle={false}
            />
            <PreferenceItem icon="dark-mode" label="Dark Mode" toggle={true} />
          </View>
        </View>

        {/* LOGOUT */}
        <View
          style={{ flexDirection: 'row', marginTop: 30, alignItems: 'center' }}
        >
          <IconSymbol name="logout" size={20} color="#ba1a1a" />
          <Text style={{ color: '#BA1A1A', fontWeight: '700' }}>Sign Out</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function PreferenceItem({ icon, label, value, toggle }: any) {
  const [enabled, setEnabled] = useState(toggle);

  return (
    <View style={styles.preferenceItem}>
      <View style={styles.preferenceLeft}>
        <IconSymbol name={icon as any} size={24} color="#434656" />
        <Text style={styles.preferenceLabel}>{label}</Text>
      </View>

      {value ? (
        <Text style={styles.preferenceValue}>{value}</Text>
      ) : (
        <Switch
          value={enabled}
          onValueChange={setEnabled}
          trackColor={{ false: '#ccc', true: '#10b98150' }}
          thumbColor={enabled ? '#10b981' : '#f4f3f4'}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  preferences: {
    marginBottom: 32,
    padding: 10,
  },
  preferencesTitle: {
    fontSize: 18,
    fontFamily: theme.typography.fontFamily.bold,
    marginBottom: 16,
  },
  preferencesList: {
    // no padding, items will stretch full width
  },
  preferenceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth, // thin divider
    borderBottomColor: '#ccc',
    paddingVertical: 16, // just vertical breathing room
  },
  preferenceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  preferenceLabel: {
    fontSize: 16,
    fontFamily: theme.typography.fontFamily.regular,
  },
  preferenceValue: {
    fontSize: 14,
    fontFamily: theme.typography.fontFamily.regular,
    color: '#10b981',
  },
  toggle: {
    width: 40,
    height: 20,
    backgroundColor: '#c3c5d950',
    borderRadius: 10,
    padding: 2,
  },
  toggleActive: {
    backgroundColor: '#00C853',
  },
  toggleThumb: {
    width: 12,
    height: 12,
    backgroundColor: '#ffffff',
    borderRadius: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
    elevation: 1,
  },
  toggleThumbActive: {
    transform: [{ translateX: 20 }],
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ba1a1a',
  },
});
