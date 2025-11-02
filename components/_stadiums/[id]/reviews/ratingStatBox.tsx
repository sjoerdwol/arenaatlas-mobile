import { LinearGradient } from "expo-linear-gradient";
import { Text, View } from "react-native";
import { UserGroupIcon } from "react-native-heroicons/outline";
import { StarIcon } from "react-native-heroicons/solid";

export default function RatingStatBox({ stat, amount }: { stat: 'visitors' | 'games' | 'ratings', amount: number }) {
  let chosenGradient;
  let icon;
  let text;
  let textColor;
  let width;

  if (stat === 'visitors') {
    chosenGradient = (
      <LinearGradient
        colors={['rgba(254,252,232,1)', 'rgba(254,249,195,1)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ position: 'absolute', inset: 0 }}
      />
    );
    icon = <UserGroupIcon size={14} color='#a16207' />;
    text = 'Besucher';
    textColor = 'text-yellow-700';
    width = 'w-[48%]';
  } else if (stat === 'games') {
    chosenGradient = (
      <LinearGradient
        colors={['rgba(240,253,244,1)', 'rgba(220,252,231,1)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ position: 'absolute', inset: 0 }}
      />
    );
    icon = <Text className="text-xs sm:text-sm">⚽</Text>;
    text = 'Spiele';
    textColor = 'text-green-700';
    width = 'w-[48%]';
  }
  else {
    chosenGradient = (
      <LinearGradient
        colors={['rgba(239,246,255,1)', 'rgba(219,234,254,1)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ position: 'absolute', inset: 0 }}
      />
    );
    icon = <StarIcon size={14} color='#1e3a8a' />;
    text = 'Bewertungen';
    textColor = 'text-blue-900';
    width = 'w-full';
  }

  const largeTextStyle = `text-xl sm:text-2xl font-bold font-ClashDisplayBold ${textColor}`;
  const outerViewStyle = `rounded-lg p-3 sm:p-4 overflow-hidden ${width}`;
  const smallTextStyle = `text-xs sm:text-sm font-medium font-ClashDisplaySemiBold ${textColor}`;

  return (
    <View className={outerViewStyle}>
      {chosenGradient}
      <View className="flex-row items-center gap-2 mb-1">
        {icon}
        <Text className={smallTextStyle}>{text}</Text>
      </View>
      <Text className={largeTextStyle}>{amount}{stat === 'games' ? '%' : ''}</Text>
    </View>
  );
}