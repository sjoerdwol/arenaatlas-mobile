import { FilterAreaProps } from "@/interfaces/stadiumFilterAreaProps";
import { Text, TextInput, View } from "react-native";
import { ChevronDownIcon, MagnifyingGlassIcon } from "react-native-heroicons/solid";
import Dropdown from 'react-native-input-select';

export default function FilterArea({ inputState, setInputState, leagueState, setLeagueState, capaState, setCapaState, sortState, setSortState, resultsFound }: FilterAreaProps) {
  return (
    <View className="gap-y-3">
      <View className="relative">
        <MagnifyingGlassIcon color='#9CA3AF' size={20} style={{ position: 'absolute', left: 10, top: 10, zIndex: 10 }} />
        <TextInput placeholder="Stadien filtern..." className="font-ClashDisplay w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg" value={inputState} onChangeText={setInputState} />
      </View>
      <View className="gap-3">
        <Dropdown
          selectedValue={leagueState}
          onValueChange={(value) => setLeagueState(value)}
          options={[
            { label: 'Alle Ligen', value: 'alle' },
            { label: 'Bundesliga', value: 'bundesliga' },
            { label: '2. Bundesliga', value: 'bundesliga2' },
            { label: '3. Liga', value: 'liga3' },
            { label: 'Regionalliga', value: 'regionalliga' },
            { label: 'Premier League', value: 'premier-league' },
            { label: 'Serie A', value: 'serie-a' },
            { label: 'Sonstige', value: 'others' }
          ]}
          dropdownIcon={<ChevronDownIcon size={16} color='#000' />}
          dropdownIconStyle={{ top: 10, right: 4 }}
          dropdownContainerStyle={{ marginBottom: 0, paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, backgroundColor: '#FFF', minWidth: 200 }}
          selectedItemStyle={{ fontSize: 14, lineHeight: 20, fontFamily: 'ClashDisplay' }}
        />
        <Dropdown
          selectedValue={capaState}
          onValueChange={(value) => setCapaState(value)}
          options={[
            { label: 'Alle Kapazitäten', value: 'alle' },
            { label: '< 10.000 Plätze', value: 'sub-10000' },
            { label: '10.000 - 30.000 Plätze', value: '10000-to-30000' },
            { label: '30.000 - 50.000 Plätze', value: '30000-to-50000' },
            { label: '> 50.000 Plätze', value: 'over-50000' }
          ]}
          dropdownIcon={<ChevronDownIcon size={16} color='#000' />}
          dropdownIconStyle={{ top: 10, right: 4 }}
          dropdownContainerStyle={{ marginBottom: 0, paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, backgroundColor: '#FFF', minWidth: 200 }}
          selectedItemStyle={{ fontSize: 14, lineHeight: 20, fontFamily: 'ClashDisplay' }}
        />
        <Dropdown
          selectedValue={sortState}
          onValueChange={(value) => setSortState(value)}
          options={[
            { label: 'Name (A-Z)', value: 'a-to-z' },
            { label: 'Name (Z-A)', value: 'z-to-a' },
            { label: 'Kapazität (Groß-Klein)', value: 'large-to-small' },
            { label: 'Kapazität (Klein-Groß)', value: 'small-to-large' },
            { label: 'Neuste zuerst', value: 'new-to-old' }
          ]}
          dropdownIcon={<ChevronDownIcon size={16} color='#000' />}
          dropdownIconStyle={{ top: 10, right: 4 }}
          dropdownContainerStyle={{ marginBottom: 0, paddingHorizontal: 16, paddingVertical: 8, borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, backgroundColor: '#FFF', minWidth: 200 }}
          selectedItemStyle={{ fontSize: 14, lineHeight: 20, fontFamily: 'ClashDisplay' }}
        />
      </View>
      <Text className="text-sm text-gray-600 font-ClashDisplay">{resultsFound} {resultsFound !== 1 ? 'Stadien' : 'Stadion'} gefunden</Text>
    </View>
  );
}