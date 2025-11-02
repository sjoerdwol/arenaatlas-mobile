import { create } from 'zustand';
import dummyStadiums from '../dummydata/stadiums.json';

export const useStadiumStore = create<StadiumStore>()((set) => ({
  stadiums: dummyStadiums,
}));