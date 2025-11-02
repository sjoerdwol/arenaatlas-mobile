import { TSelectedItem } from "react-native-input-select/lib/typescript/src/types/index.types";

interface FilterAreaProps {
  inputState: string;
  setInputState: React.Dispatch<React.SetStateAction<string>>
  leagueState: TSelectedItem | TSelectedItem[];
  setLeagueState: React.Dispatch<React.SetStateAction<TSelectedItem | TSelectedItem[]>>
  capaState: TSelectedItem | TSelectedItem[];
  setCapaState: React.Dispatch<React.SetStateAction<TSelectedItem | TSelectedItem[]>>
  sortState: TSelectedItem | TSelectedItem[];
  setSortState: React.Dispatch<React.SetStateAction<TSelectedItem | TSelectedItem[]>>
  resultsFound: number;
}