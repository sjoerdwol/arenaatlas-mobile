import { router } from 'expo-router';
import { Image, Pressable, Text, View } from "react-native";
import { FlagIcon, MapPinIcon, StarIcon as StarIconOutline, UserGroupIcon } from 'react-native-heroicons/outline';
import { StarIcon as StarIconSolid } from 'react-native-heroicons/solid';

export default function StadiumCardLarge({ id, name, team, city, capacity, league, score }: { id: number, name: string, team: string, city: string, capacity: number, league: string, score: number }) {
  return (
    <Pressable className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-[0px_1px_2px_0px_rgba(0,_0,_0,_0.05)]" onPress={() => router.navigate(`/${id}`)}>
      <View className="relative h-44 overflow-hidden">
        <Image source={require('@/dummydata/images/interior-YNdM3t_AFT.jpeg')} className="w-full h-full object-cover" />
        <View className="absolute top-3 right-3">
          <Text className="bg-white/95 backdrop-blur-sm text-gray-800 text-xs font-ClashDisplaySemiBold px-3 py-1.5 rounded-full shadow-sm">{league !== 'others' ? league : 'Sonstige'}</Text>
        </View>
      </View>
      <View className="p-5">
        <Text className="font-ClashDisplayBold mb-1 text-gray-900 text-lg">{name.toUpperCase()}</Text>
        <View className="gap-y-2 mb-4">
          <View className="flex-row items-center">
            <FlagIcon size={14} color='#9CA3AF' />
            <Text className="font-bold font-ClashDisplayBold ml-2 text-gray-600">{team}</Text>
          </View>
          <View className="flex-row items-center">
            <MapPinIcon size={14} color='#9CA3AF' />
            <Text className="font-ClashDisplay ml-2 text-gray-600">{city}</Text>
          </View>
          <View className="flex-row items-center">
            <UserGroupIcon size={14} color='#9CA3AF' />
            <Text className="font-ClashDisplay ml-2 text-gray-600">{capacity} Plätze</Text>
          </View>
        </View>
        <View className="pt-3 border-t border-gray-100">
          <View className="flex-row items-center gap-2">
            <View className="flex-row items-center gap-1">
              {score >= 0.5 ? <StarIconSolid size={14} color='#FACC15' /> : <StarIconOutline size={14} color='#D1D5DB' />}
              {score >= 1.5 ? <StarIconSolid size={14} color='#FACC15' /> : <StarIconOutline size={14} color='#D1D5DB' />}
              {score >= 2.5 ? <StarIconSolid size={14} color='#FACC15' /> : <StarIconOutline size={14} color='#D1D5DB' />}
              {score >= 3.5 ? <StarIconSolid size={14} color='#FACC15' /> : <StarIconOutline size={14} color='#D1D5DB' />}
              {score >= 4.5 ? <StarIconSolid size={14} color='#FACC15' /> : <StarIconOutline size={14} color='#D1D5DB' />}
            </View>
            <Text className="font-ClashDisplaySemiBold text-sm text-gray-700">{score}</Text>
            <Text className="font-ClashDisplay text-xs text-gray-500">(2 Bewertungen)</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}