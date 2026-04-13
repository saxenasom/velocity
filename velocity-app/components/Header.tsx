import { View, Text, Image } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { theme } from '../theme';

export default function Header({
  variant = 'brand',
  title,
}: {
  variant?: 'brand' | 'title';
  title?: string;
}) {
  return (
    <View
      style={{
        paddingTop: 50,
        paddingBottom: 16,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(248,249,250,0.9)',
      }}
    >
      {/* LEFT */}
      <View style={{ flex: 0, alignItems: 'center' }}>
        {variant === 'brand' ? (
          <Text
            style={{
              fontSize: 26,
              fontFamily: theme.typography.fontFamily.extraBold,
              color: theme.colors.primary,
              letterSpacing: -1,
            }}
          >
            VELOCITY
          </Text>
        ) : (
          <Text
            style={{
              fontSize: 24,
              fontFamily: theme.typography.fontFamily.bold,
            }}
          >
            {title}
          </Text>
        )}
      </View>

      {/* RIGHT */}
      <View
        style={{
          width: 40,
          height: 40,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <MaterialIcons
          name="notifications"
          size={22}
          color={theme.colors.textMuted}
        />
      </View>
    </View>
  );
}
