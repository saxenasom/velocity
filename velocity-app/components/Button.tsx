import { Pressable, Text } from 'react-native';
import { theme } from '../theme';

export default function Button({ title }: { title: string }) {
  return (
    <Pressable
      style={{
        backgroundColor: theme.colors.primary,
        padding: theme.spacing.md,
        borderRadius: 12,
        alignItems: 'center',
      }}
    >
      <Text style={{ color: '#fff', fontWeight: '700' }}>{title}</Text>
    </Pressable>
  );
}
