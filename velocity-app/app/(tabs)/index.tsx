import { View, Text, ScrollView, Image } from 'react-native';
import { theme } from '../../theme';
import Header from '../../components/Header';
import SearchBar from '../../components/SearchBar';
import PlaceCard from '../../components/PlaceCard';

export default function Home() {
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <Header variant="brand" />

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {/* HERO */}
        <Text
          style={{
            color: theme.colors.primary,
            fontFamily: theme.typography.fontFamily.extraBold,
          }}
        >
          Welcome back, John
        </Text>

        <Text
          style={{
            fontSize: 34,
            fontFamily: theme.typography.fontFamily.extraBold,
            marginTop: 10,
            lineHeight: 40,
          }}
        >
          Ready for your {'\n'}
          <Text style={{ color: theme.colors.primary }}>next move?</Text>
        </Text>

        {/* SEARCH */}
        <SearchBar />

        {/* SAVED PLACES */}
        <View style={{ marginTop: 30 }}>
          <Text
            style={{
              fontFamily: theme.typography.fontFamily.extraBold,
              fontSize: 18,
            }}
          >
            Saved Places
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ marginTop: 15 }}
          >
            <PlaceCard title="Home" subtitle="25 mins away" icon="home" />
            <PlaceCard title="Work" subtitle="12 mins away" icon="work" />
            <PlaceCard
              title="Gym"
              subtitle="45 mins away"
              icon="fitness-center"
            />
          </ScrollView>
        </View>

        {/* MAP */}
        <View
          style={{
            marginTop: 30,
            height: 200,
            borderRadius: 20,
            overflow: 'hidden',
          }}
        >
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b',
            }}
            style={{ width: '100%', height: '100%' }}
          />
        </View>
      </ScrollView>
    </View>
  );
}
