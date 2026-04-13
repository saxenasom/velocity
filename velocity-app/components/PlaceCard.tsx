import { View, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { theme } from '../theme';

export default function PlaceCard({ title, subtitle, icon }: any) {
  return (
    <View
      style={{
        width: 140,
        backgroundColor: theme.colors.surface,
        padding: 16,
        borderRadius: 20,
        marginRight: 12,
      }}
    >
      <View
        style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          backgroundColor: '#ECFDF5',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <MaterialIcons name={icon} size={20} color={theme.colors.primary} />
      </View>

      <Text style={{ fontWeight: '700', marginTop: 10 }}>{title}</Text>
      <Text style={{ color: theme.colors.textMuted, fontSize: 12 }}>
        {subtitle}
      </Text>
    </View>
  );
}
