import { LinearGradient } from "expo-linear-gradient";
import { Image, Text, View } from "react-native";
import { ArrowDownIcon, StarIcon } from "react-native-heroicons/solid";

export default function Header({ stadium }: { stadium: { id: number, name: string, team: string, city: string, capacity: number, score: number, league: string } }) {
  return (
    <>
      <View className="mb-6">
        <View className="rounded-lg overflow-hidden shadow-[0px_1px_2px_0px_rgba(0,_0,_0,_0.05)] relative">
          <Image source={require('@/dummydata/images/interior-YNdM3t_AFT.jpeg')} className="w-full h-48 sm:h-64 md:h-80 object-cover" />
        </View>
      </View>
      <View className="bg-white rounded-lg shadow-[0px_1px_2px_0px_rgba(0,_0,_0,_0.05)] p-4 sm:p-6 mb-6">
        <View className="gap-4 mb-6">
          <Text className="text-2xl sm:text-3xl lg:text-4xl font-ClashDisplayBold font-bold text-light-secondary leading-tight uppercase">{stadium?.name}</Text>
          <View className="flex-row items-center justify-between gap-3">
            <View className="gap-1">
              <Text className="font-ClashDisplayMedium font-medium text-sm sm:text-base text-gray-600">{stadium?.team}</Text>
              <View className="flex-row items-center gap-2">
                <Text className="text-sm sm:text-base text-gray-600 font-ClashDisplay">{stadium?.city}</Text>
                <Text className="text-sm sm:text-base text-gray-600 font-ClashDisplay">•</Text>
                <Text className="text-sm sm:text-base text-gray-600 font-ClashDisplay">{stadium?.capacity} Plätze</Text>
              </View>
            </View>
            <Text className="bg-green-100 text-green-800 text-xs sm:text-sm font-ClashDisplaySemiBold font-semibold px-3 py-1 rounded whitespace-nowrap">{stadium?.league !== 'others' ? stadium?.league : 'Sonstige'}</Text>
          </View>
          <View className="flex-row items-center gap-2 py-2 px-3 rounded-lg border border-yellow-200 overflow-hidden">
            <LinearGradient
              colors={['rgba(254,252,232,1)', 'rgba(254,249,195,1)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{ position: 'absolute', inset: 0 }}
            />
            <View className="flex-row items-center gap-1">
              {stadium!.score >= 0.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
              {stadium!.score >= 1.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
              {stadium!.score >= 2.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
              {stadium!.score >= 3.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
              {stadium!.score >= 4.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            </View>
            <Text className="text-sm sm:text-base font-ClashDisplaySemiBold font-semibold text-gray-900">{stadium?.score}</Text>
            <Text className="text-xs sm:text-sm text-gray-600 font-ClashDisplay">(2 Bewertungen)</Text>
            <View className="ml-auto">
              <ArrowDownIcon size={14} color='#4b5563' />
            </View>
          </View>
        </View>
        <View className="gap-2">
          <View className="bg-green-600 px-4 sm:px-6 py-2 rounded-lg w-full">
            <Text className="text-white text-sm sm:text-base font-ClashDisplayMedium text-center">Informationen bearbeiten</Text>
          </View>
          <View className="bg-gray-200 px-4 sm:px-6 py-2 rounded-lg w-full">
            <Text className="text-gray-700 text-sm sm:text-base font-ClashDisplayMedium text-center">Verlauf</Text>
          </View>
        </View>
      </View>
    </>
  );
}