import { Text, View } from "react-native";
import { HandThumbDownIcon, HandThumbUpIcon } from "react-native-heroicons/outline";
import { StarIcon } from "react-native-heroicons/solid";
import UserReviewChip from "./userReviewChip";

export default function UserReview() {
  const score = 2.8;

  return (
    <View className="border rounded-lg p-4 border-gray-200">
      <View className="flex-row items-start justify-between mb-3">
        <View className="flex-1">
          <Text className="mb-1 font-semibold font-ClashDisplaySemiBold text-gray-900">Unkreativbegabt</Text>
          <View className="flex-row items-center gap-1">
            {score >= 0.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            {score >= 1.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            {score >= 2.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            {score >= 3.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            {score >= 4.5 ? <StarIcon size={14} color='#FACC15' /> : <StarIcon size={14} color='#D1D5DB' />}
            <Text className="text-sm text-gray-600 font-ClashDisplay ml-1">({score})</Text>
          </View>
        </View>
        <Text className="text-xs text-gray-500 font-ClashDisplay">30.10.2025</Text>
      </View>
      <View className="flex-row flex-wrap gap-2 mb-3">
        <UserReviewChip text="🎭 Atmosphäre" rating="3" />
        <UserReviewChip text="👀 Sicht" rating="2" />
        <UserReviewChip text="🚻 Einrichtungen" rating="1" />
        <UserReviewChip text="🍔 Verpflegung" rating="4" />
      </View>
      <View className="flex-row items-center justify-between pt-3 border-t border-gray-200">
        <View className="flex-row items-center gap-4">
          <View className="flex-row items-center gap-1">
            <HandThumbUpIcon size={20} color='#4b5563' />
            <Text className="text-sm text-gray-600">3</Text>
          </View>
          <View className="flex-row items-center gap-1">
            <HandThumbDownIcon size={20} color='#4b5563' />
            <Text className="text-sm text-gray-600">6</Text>
          </View>
        </View>
      </View>
    </View>
  );
}