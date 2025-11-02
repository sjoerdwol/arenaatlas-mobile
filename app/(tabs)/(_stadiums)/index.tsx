import FilterArea from "@/components/_stadiums/filterArea";
import Hero from "@/components/_stadiums/hero";
import StadiumCardLarge from "@/components/_stadiums/stadiumCardLarge";
import { useStadiumStore } from "@/stores/stadiumStore";
import { filterAndSortStadiums } from "@/utils/filterAndSortStadiums";
import { useState } from "react";
import { FlatList, ScrollView, Text, View } from "react-native";
import { TSelectedItem } from "react-native-input-select/lib/typescript/src/types/index.types";

export default function Index() {
  const { stadiums } = useStadiumStore((state) => state);
  const [filterInput, setFilterInput] = useState('');
  const [leagueSelection, setLeagueSelection] = useState<TSelectedItem | TSelectedItem[]>('alle');
  const [capacitySelection, setCapacitySelection] = useState<TSelectedItem | TSelectedItem[]>('alle');
  const [sortSelection, setSortSelection] = useState<TSelectedItem | TSelectedItem[]>('a-to-z');

  const stadiumsToDisplay = filterAndSortStadiums(stadiums, filterInput, leagueSelection, capacitySelection, sortSelection);

  return (
    <ScrollView className="bg-gray-50 flex-1" showsVerticalScrollIndicator={false}>
      <Hero />
      <View className="px-4">
        <View className="mb-6 gap-y-4">
          <Text className="font-ClashDisplayBold text-2xl text-gray-800">ALLE STADIEN</Text>
          <FilterArea
            inputState={filterInput}
            setInputState={setFilterInput}
            leagueState={leagueSelection}
            setLeagueState={setLeagueSelection}
            capaState={capacitySelection}
            setCapaState={setCapacitySelection}
            sortState={sortSelection}
            setSortState={setSortSelection}
            resultsFound={stadiumsToDisplay.length}
          />
        </View>
        <FlatList
          keyExtractor={(_, index) => index.toString()}
          data={stadiumsToDisplay}
          renderItem={({ item }) => (
            <StadiumCardLarge
              id={item.id}
              name={item.name}
              team={item.team}
              city={item.city}
              capacity={item.capacity}
              league={item.league}
              score={item.score}
            />
          )}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ gap: 24 }}
        />
      </View>
      <Text className="text-center py-8 text-gray-500 text-sm font-ClashDisplay">Alle {stadiumsToDisplay.length > 1 ? stadiumsToDisplay.length : ''} Stadien angezeigt</Text>
    </ScrollView>
  );
}
