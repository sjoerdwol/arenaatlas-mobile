import { LinearGradient } from "expo-linear-gradient";
import { Image, Text, TextInput, View } from "react-native";
import { MagnifyingGlassIcon } from "react-native-heroicons/solid";

export default function Hero() {
  return (
    <View className="mb-12">
      <View className="relative w-full h-[500px] overflow-visible">
        <View className="absolute inset-0 overflow-hidden">
          <Image source={require('@/dummydata/images/interior-YNdM3t_AFT.jpeg')} className="w-full h-full object-cover" />
          <LinearGradient
            colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.5)', 'rgba(0,0,0,0.7)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ position: 'absolute', inset: 0 }}
          />
        </View>
        <View className="relative h-full items-center justify-center px-4 sm:px-6 lg:px-8">
          <Text
            className="text-3xl sm:text-4xl lg:text-5xl text-white font-ClashDisplayBold text-center mb-3 uppercase"
            style={{ textShadowColor: 'rgba(0, 0, 0, 0.25)', textShadowOffset: { width: 0, height: 25 }, textShadowRadius: 25, }}
          >
            Willkommen bei Arena Atlas
          </Text>
          <Text
            className="font-ClashDisplayMedium text-base sm:text-lg lg:text-xl text-center mb-8 text-white/90"
            style={{ textShadowColor: 'rgba(0, 0, 0, 0.1)', textShadowOffset: { width: 0, height: 10 }, textShadowRadius: 10, }}
          >
            Deine Datenbank für Fußballstadien weltweit. Von der Community, für die Community.
          </Text>
          <View className="w-full px-4 max-w-3xl xl:max-w-4xl relative">
            <View className="relative">
              <MagnifyingGlassIcon color='#9CA3AF' size={24} style={{ position: 'absolute', left: 12, top: 14, zIndex: 10 }} />
              <TextInput placeholder="Stadion, Verein oder Stadt suchen..." className="font-ClashDisplay w-full pl-12 pr-4 py-4 text-lg text-gray-900 bg-white rounded-xl shadow-2xl ring-0 outline-0" />
            </View>
          </View>
          <View className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 bg-black/60 rounded-lg p-3 max-w-xs">
            <View className="items-center gap-3">
              <View className="items-end">
                <Text className="text-xs text-yellow-400 font-semibold font-ClashDisplaySemiBold mb-0.5">⭐ Stadion des Tages</Text>
                <Text className="text-sm font-bold font-ClashDisplayBold text-white">Ajinomoto Stadium</Text>
                <Text className="text-xs text-gray-300 font-ClashDisplay">Ajinomoto Stadium</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}