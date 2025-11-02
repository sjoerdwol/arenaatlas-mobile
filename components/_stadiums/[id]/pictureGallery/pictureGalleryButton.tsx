import { Text, View } from "react-native";

export default function PictureGalleryButton({ isActive, text }: { isActive: boolean, text: string }) {
  const textStyle = `text-xs sm:text-sm font-ClashDisplayMedium ${isActive ? 'text-white' : 'text-gray-700'}`;
  const viewStyle = `px-2 sm:px-3 py-1 rounded-lg ${isActive ? 'bg-green-600' : 'bg-gray-200'}`;

  return (
    <View className={viewStyle}>
      <Text className={textStyle}>{text}</Text>
    </View>
  );
}