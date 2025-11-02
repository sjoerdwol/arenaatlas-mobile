import { Image, Text, View } from "react-native";

export default function PictureGalleryPicture({ isMain }: { isMain: boolean }) {
  return (
    <View className="relative rounded-lg overflow-hidden shadow-[0px_1px_2px_0px_rgba(0,_0,_0,_0.05)] w-[48%] sm:w-[32%] md:w-[24%]">
      <Image source={require('@/dummydata/images/interior-YNdM3t_AFT.jpeg')} className="w-full h-32 sm:h-40 md:h-48 object-cover" />
      {isMain && <Text className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded font-ClashDisplayMedium">Hauptbild</Text>}
    </View>
  );
}