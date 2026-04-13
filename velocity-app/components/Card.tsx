import { View } from 'react-native';
import { theme } from '../theme';

export default function Card({ children }: any) {
  return (
    <View
      style={{
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.md,
        borderRadius: 16,
        marginBottom: theme.spacing.md,
      }}
    >
      {children}
    </View>
  );
}
