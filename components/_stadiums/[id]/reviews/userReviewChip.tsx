import { Text, View } from "react-native";

export default function UserReviewChip({ rating, text }: { rating: string, text: string }) {
  return (
    <View className="bg-gray-100 px-2 py-1 rounded">
      <Text className="text-xs text-gray-600 font-ClashDisplay">{text}: {rating}/5</Text>
    </View>
  );
}