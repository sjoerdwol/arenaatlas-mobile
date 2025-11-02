import BlurImageBackground from "@/components/_stadiums/[id]/blurImageBackgroud";
import Header from "@/components/_stadiums/[id]/header";
import PictureGallery from "@/components/_stadiums/[id]/pictureGallery/pictureGallery";
import Reviews from "@/components/_stadiums/[id]/reviews/reviews";
import { useStadiumStore } from "@/stores/stadiumStore";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";

export default function StadiumDetailView() {
  const { id } = useLocalSearchParams();
  let stadiumId: string | null = null;

  if (typeof id === 'string') stadiumId = id;
  else if (Array.isArray(id) && id.length > 0) stadiumId = id[0];

  const { stadiums } = useStadiumStore((state) => state);
  const stadium = stadiums.find((stadium) => stadium.id.toString() === stadiumId);

  return (
    <ScrollView className="bg-gray-50 flex-1" showsVerticalScrollIndicator={false}>
      <BlurImageBackground />
      <View className="relative px-4 max-w-4xl pt-8 mb-12">
        <Header stadium={stadium!} />
        <View className="sticky mb-6">
          <View className="bg-white shadow-[0px_1px_2px_0px_rgba(0,_0,_0,_0.05)] rounded-t-lg">
            <View className="flex flex-row">
              <View className="flex-1 px-4 py-3 border-b-2 border-green-600">
                <Text className="text-sm font-medium font-ClashDisplaySemiBold text-green-600 text-center">Übersicht</Text>
              </View>
              <View className="flex-1 px-4 py-3 border-b border-gray-200">
                <Text className="text-sm font-medium font-ClashDisplaySemiBold text-gray-600 text-center">Fan-Infos</Text>
              </View>
            </View>
          </View>
        </View>
        <View className="gap-y-6">
          <PictureGallery />
          <Reviews stadium={stadium!} />
        </View>
      </View>
    </ScrollView >
  );
}