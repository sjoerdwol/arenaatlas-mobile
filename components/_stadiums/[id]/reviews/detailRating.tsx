import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";
import { StarIcon } from "react-native-heroicons/solid";

export default function DetailRating({ emoji, stadium, text, width }: { emoji: string, stadium: { id: number, name: string, team: string, city: string, capacity: number, score: number, league: string }, text: string, width: number }) {
  return (
    <View className="mb-3 last:mb-0">
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-row items-center gap-2">
          <Text className="text-lg">{emoji}</Text>
          <Text className="text-sm font-medium font-ClashDisplayMedium text-gray-700">{text}</Text>
        </View>
        <View className="flex-row items-center gap-2">
          <View className="flex-row items-center">
            {stadium.score >= 0.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            {stadium.score >= 1.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            {stadium.score >= 2.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            {stadium.score >= 3.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            {stadium.score >= 4.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
          </View>
          <Text className="text-sm font-bold font-ClashDisplayBold text-gray-900 min-w-[2rem] text-right">{stadium.score}</Text>
          <Text className="text-xs text-gray-500 font-ClashDisplay">(2)</Text>
        </View>
      </View>
      <View className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <LinearGradient
          colors={['rgba(250,204,21,1)', 'rgba(234,179,8,1)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ position: 'absolute', height: 7, width: `${width}%`, borderRadius: 9999 }}
        />
      </View>
    </View>
  );
}