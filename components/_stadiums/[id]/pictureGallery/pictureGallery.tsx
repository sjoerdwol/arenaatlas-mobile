import { Text, View } from "react-native";
import PictureGalleryButton from "./pictureGalleryButton";
import PictureGalleryPicture from "./pictureGalleryPicture";

export default function PictureGallery() {
  return (
    <View className="p-4 sm:p-6 rounded-lg border border-gray-200 shadow-[0px_1px_2px_0px_rgba(0,_0,_0,_0.05)] bg-white">
      <Text className="mb-4 sm:mb-6 text-xl sm:text-2xl font-bold font-ClashDisplayBold text-gray-800 uppercase">Bildergalerie</Text>
      <View className="mb-4 sm:mb-6 gap-2 flex-row flex-wrap">
        <PictureGalleryButton isActive={true} text="Alle" />
        <PictureGalleryButton isActive={false} text="Innenansicht" />
      </View>
      <View className="flex-row gap-2 sm:gap-4">
        <PictureGalleryPicture isMain={true} />
        <PictureGalleryPicture isMain={false} />
      </View>
    </View>
  );
}