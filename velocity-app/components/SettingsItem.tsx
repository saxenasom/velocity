import { View, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { theme } from '../theme';

export default function SettingsItem({ icon, title, subtitle }: any) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 16,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: theme.colors.surfaceLow,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <MaterialIcons name={icon} size={20} color={theme.colors.primary} />
        </View>

        <View>
          <Text style={{ fontWeight: '700' }}>{title}</Text>
          <Text style={{ fontSize: 12, color: theme.colors.textMuted }}>
            {subtitle}
          </Text>
        </View>
      </View>

      <MaterialIcons name="chevron-right" size={20} color="#999" />
    </View>
  );
}
