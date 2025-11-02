import { LinearGradient } from "expo-linear-gradient";
import { Image, View } from "react-native";

export default function BlurImageBackground() {
  return (
    <View className="absolute top-0 left-0 right-0 h-[600px] overflow-hidden">
      <Image source={require('@/dummydata/images/interior-YNdM3t_AFT.jpeg')} className="w-full h-full object-cover scale-110" blurRadius={10} />
      <LinearGradient
        colors={['rgba(0,0,0,0.7)', 'rgba(243,244,246,0.7)', 'rgba(249,250,251,1)']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={{ position: 'absolute', inset: 0 }}
      />
    </View>
  );
}