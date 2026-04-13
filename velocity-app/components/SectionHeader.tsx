import { View, Text } from 'react-native';
import { theme } from '../theme';

export default function SectionHeader({ title, right }: any) {
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: '700' }}>{title}</Text>
      {right && <Text style={{ color: theme.colors.textMuted }}>{right}</Text>}
    </View>
  );
}
