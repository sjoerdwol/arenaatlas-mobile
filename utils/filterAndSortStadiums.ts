export function filterAndSortStadiums(stadiums: Array<any>, filter: string, leagueSelection: any, capacitySelection: any, sortSelection: any): Array<any> {

  let stadiumsToDisplay = [...stadiums];

  stadiumsToDisplay = stadiumsToDisplay.filter((stadium => stadium.name.includes(filter) || stadium.team.includes(filter) || stadium.city.includes(filter)));

  if (leagueSelection !== 'alle') {
    stadiumsToDisplay = stadiumsToDisplay.filter((stadium) => stadium.league === leagueSelection);
  }

  if (capacitySelection !== 'alle') {
    switch (capacitySelection) {
      case 'sub-10000':
        stadiumsToDisplay = stadiumsToDisplay.filter((stadium) => stadium.capacity < 10000);
        break;
      case '10000-to-30000':
        stadiumsToDisplay = stadiumsToDisplay.filter((stadium) => stadium.capacity > 10000 && stadium.capacity < 30000);
        break;
      case '30000-to-50000':
        stadiumsToDisplay = stadiumsToDisplay.filter((stadium) => stadium.capacity > 30000 && stadium.capacity < 50000);
        break;
      case 'over-50000':
        stadiumsToDisplay = stadiumsToDisplay.filter((stadium) => stadium.capacity > 50000);
        break;
      default:
        break;
    }
  }

  switch (sortSelection) {
    case 'a-to-z':
      stadiumsToDisplay.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'z-to-a':
      stadiumsToDisplay.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'large-to-small':
      stadiumsToDisplay.sort((a, b) => b.capacity - a.capacity);
      break;
    case 'small-to-large':
      stadiumsToDisplay.sort((a, b) => a.capacity - b.capacity);
      break;
    case 'new-to-old':
      stadiumsToDisplay.sort((a, b) => a.name.localeCompare(b.name));
      break;
    default:
      stadiumsToDisplay.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  return stadiumsToDisplay;
}