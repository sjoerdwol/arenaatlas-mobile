import { View } from 'react-native';
import { HomeIcon, TrophyIcon, UserCircleIcon } from 'react-native-heroicons/outline';

export default function TabBarIcon({ color, icon, size }: { color: string, icon: string, size: number }) {
  let tabIcon;

  if (icon === 'home') { tabIcon = <HomeIcon color={color} size={size} /> }
  else if (icon === 'user-circle') { tabIcon = <UserCircleIcon color={color} /> }
  else { tabIcon = <TrophyIcon color={color} /> }

  return (
    <View>
      {tabIcon}
    </View>
  );
}