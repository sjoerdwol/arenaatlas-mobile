import { Text, View } from "react-native";
import DetailRating from "./detailRating";
import RatingStatBox from "./ratingStatBox";
import UserReview from "./userReview";

export default function Reviews({ stadium }: { stadium: { id: number, name: string, team: string, city: string, capacity: number, score: number, league: string } }) {
  return (
    <View className="p-4 sm:p-6 rounded-lg border border-gray-200 shadow-[0px_1px_2px_0px_rgba(0,_0,_0,_0.05)] bg-white">
      <Text className="mb-4 sm:mb-6 text-xl sm:text-2xl font-bold font-ClashDisplayBold text-gray-800 uppercase">Bewertungen von Besuchern</Text>
      <View className="mb-6">
        <View className="gap-3 sm:gap-4 mb-4">
          <View className="flex-row gap-3 sm:gap-4">
            <RatingStatBox stat='visitors' amount={2} />
            <RatingStatBox stat='games' amount={100} />
          </View>
          <RatingStatBox stat='ratings' amount={2} />
        </View>
        <View className="gap-y-3 bg-gray-50 rounded-lg p-4">
          <DetailRating emoji="🎭" text="Atmosphäre" stadium={stadium} width={30} />
          <DetailRating emoji="👀" text="Sicht aufs Spielfeld" stadium={stadium} width={60} />
          <DetailRating emoji="🚻" text="Einrichtungen" stadium={stadium} width={70} />
          <DetailRating emoji="🍔" text="Verpflegung" stadium={stadium} width={20} />
        </View>
      </View>
      <View className="mb-4 pb-4 border-b border-gray-200">
        <View className="gap-3">
          <Text className="text-lg font-bold font-ClashDisplayBold text-gray-800 uppercase">X Bewertungen</Text>
          <View className="flex-row items-center gap-2">
            <View className="flex-1 px-3 py-1.5 rounded-lg bg-green-600">
              <Text className="text-xs sm:text-sm text-white font-ClashDisplayMedium text-center">Hilfreichste</Text>
            </View>
            <View className="flex-1 px-3 py-1.5 rounded-lg bg-gray-100">
              <Text className="text-xs sm:text-sm text-gray-700 font-ClashDisplayMedium text-center">Neueste</Text>
            </View>
          </View>
        </View>
      </View>
      <View className="gap-y-6">
        <UserReview />
      </View>
    </View>
  );
}