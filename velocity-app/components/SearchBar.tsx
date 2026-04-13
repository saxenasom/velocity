import { View, TextInput, Pressable, Text } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { theme } from '../theme';

export default function SearchBar() {
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: theme.colors.surface,
        borderRadius: 20,
        padding: 8,
        alignItems: 'center',
        marginTop: 20,
      }}
    >
      <MaterialIcons name="search" size={24} color={theme.colors.primary} />

      <TextInput placeholder="Where to?" style={{ flex: 1, marginLeft: 10 }} />

      <Pressable
        style={{
          backgroundColor: theme.colors.primary,
          paddingHorizontal: 16,
          paddingVertical: 10,
          borderRadius: 12,
        }}
      >
        <Text style={{ color: '#fff', fontWeight: '700' }}>Go</Text>
      </Pressable>
    </View>
  );
}
