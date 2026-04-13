import { View, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { theme } from '../theme';

export default function ActivityItem({
  title,
  subtitle,
  amount,
  status,
  icon,
}: any) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 20,
        backgroundColor: theme.colors.surface,
        marginBottom: 10,
      }}
    >
      <View style={{ flexDirection: 'row', gap: 12 }}>
        <View
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: '#ECFDF5',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <MaterialIcons name={icon} size={20} color={theme.colors.primary} />
        </View>

        <View>
          <Text style={{ fontFamily: theme.typography.fontFamily.bold }}>
            {title}
          </Text>
          <Text style={{ fontSize: 12, color: theme.colors.textMuted }}>
            {subtitle}
          </Text>
        </View>
      </View>

      <View style={{ alignItems: 'flex-end' }}>
        <Text style={{ fontFamily: theme.typography.fontFamily.bold }}>
          {amount}
        </Text>
        <Text
          style={{
            fontSize: 10,
            color:
              status === 'Completed'
                ? theme.colors.success
                : theme.colors.textMuted,
          }}
        >
          {status}
        </Text>
      </View>
    </View>
  );
}
