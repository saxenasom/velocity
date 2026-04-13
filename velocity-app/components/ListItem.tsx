import { View, Text } from 'react-native';
import { theme } from '../theme';

export default function ListItem({ title, subtitle, amount }: any) {
  return (
    <View
      style={{
        padding: theme.spacing.md,
        flexDirection: 'row',
        justifyContent: 'space-between',
      }}
    >
      <View>
        <Text style={{ fontWeight: '700' }}>{title}</Text>
        <Text style={{ color: theme.colors.muted }}>{subtitle}</Text>
      </View>
      <Text style={{ fontWeight: '700' }}>{amount}</Text>
    </View>
  );
}
