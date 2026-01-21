// International Regions Database - All Countries and Major Cities with Districts/Counties
const internationalRegions = {
  "Asia": {
    "South Korea": {
      "Seoul": ["Gangnam", "Gangdong", "Gangbuk", "Gangseo", "Gwanak", "Gwangjin", "Guro", "Geumcheon", "Nowon", "Dobong", "Dongdaemun", "Dongjak", "Mapo", "Seodaemun", "Seocho", "Seongdong", "Seongbuk", "Songpa", "Yangcheon", "Yeongdeungpo", "Yongsan", "Eunpyeong", "Jongno", "Jung", "Jungnang"],
      "Busan": ["Jung", "Seo", "Dong", "Yeongdo", "Busanjin", "Dongnae", "Nam", "Buk", "Haeundae", "Saha", "Geumjeong", "Gangseo", "Yeongdo", "Suyeong", "Gijang"],
      "Incheon": ["Jung", "Dong", "Michuhol", "Yeonsu", "Namdong", "Bupyeong", "Gyeyang", "Seo", "Ganghwa", "Ongjin"],
      "Daegu": ["Jung", "Dong", "Seo", "Nam", "Buk", "Suseong", "Dalseo", "Dalseong"],
      "Gwangju": ["Dong", "Nam", "Seo", "Buk", "Gwangsan"],
      "Daejeon": ["Dong", "Jung", "Seo", "Yuseong", "Daedeok"],
      "Ulsan": ["Jung", "Nam", "Dong", "Buk", "Ulju"]
    },
    "Japan": {
      "Tokyo": ["Shinjuku", "Shibuya", "Minato", "Chiyoda", "Taito", "Setagaya", "Shinagawa", "Nakano", "Suginami", "Bunkyo"],
      "Osaka": ["Kita", "Chuo", "Naniwa", "Tennoji", "Abeno", "Sumiyoshi", "Yodogawa", "Fukushima", "Nishinari", "Ikuno"],
      "Kyoto": ["Nakagyo", "Higashiyama", "Kamigyo", "Shimogyo", "Sakyo", "Fushimi", "Ukyo", "Kita", "Minami", "Yamashina"],
      "Yokohama": ["Naka", "Minato", "Nishi", "Kanagawa", "Aoba", "Tsurumi", "Kohoku", "Totsuka", "Konan", "Hodogaya"],
      "Nagoya": ["Naka", "Higashi", "Nishi", "Minato", "Chikusa", "Showa", "Nakamura", "Meito", "Atsuta", "Tenpaku"]
    },
    "China": {
      "Beijing": ["Dongcheng", "Xicheng", "Chaoyang", "Haidian", "Fengtai", "Shijingshan", "Mentougou", "Fangshan", "Tongzhou", "Shunyi"],
      "Shanghai": ["Huangpu", "Xuhui", "Changning", "Jing'an", "Putuo", "Hongkou", "Yangpu", "Pudong", "Minhang", "Baoshan"],
      "Guangzhou": ["Yuexiu", "Liwan", "Haizhu", "Tianhe", "Baiyun", "Huangpu", "Panyu", "Huadu", "Nansha", "Zengcheng"],
      "Shenzhen": ["Futian", "Luohu", "Nanshan", "Yantian", "Bao'an", "Longgang", "Longhua", "Pingshan", "Guangming", "Dapeng"]
    },
    "India": {
      "Mumbai": ["South Mumbai", "Central Mumbai", "Western Suburbs", "Eastern Suburbs", "Harbor Suburbs", "Navi Mumbai"],
      "Delhi": ["New Delhi", "North Delhi", "South Delhi", "East Delhi", "West Delhi", "Central Delhi", "North East Delhi", "North West Delhi", "South West Delhi", "South East Delhi"],
      "Bangalore": ["Central Bangalore", "North Bangalore", "South Bangalore", "East Bangalore", "West Bangalore"],
      "Hyderabad": ["Old City", "Central Hyderabad", "North Hyderabad", "South Hyderabad", "East Hyderabad", "West Hyderabad"]
    }
  },
  "Europe": {
    "United Kingdom": {
      "London": ["City of London", "City of Westminster", "Kensington and Chelsea", "Hammersmith and Fulham", "Wandsworth", "Lambeth", "Southwark", "Tower Hamlets", "Hackney", "Islington"],
      "Birmingham": ["Birmingham Central", "Birmingham North", "Birmingham South", "Birmingham East", "Birmingham West"],
      "Manchester": ["Manchester Central", "Manchester North", "Manchester South", "Manchester East", "Manchester West"]
    },
    "Germany": {
      "Berlin": ["Mitte", "Friedrichshain-Kreuzberg", "Pankow", "Charlottenburg-Wilmersdorf", "Spandau", "Steglitz-Zehlendorf", "Tempelhof-Schöneberg", "Neukölln", "Treptow-Köpenick", "Marzahn-Hellersdorf"],
      "Hamburg": ["Hamburg-Mitte", "Altona", "Eimsbüttel", "Hamburg-Nord", "Wandsbek", "Bergedorf", "Harburg"],
      "Munich": ["Altstadt-Lehel", "Ludwigsvorstadt-Isarvorstadt", "Maxvorstadt", "Schwabing-West", "Au-Haidhausen", "Sendling", "Sendling-Westpark", "Schwanthalerhöhe", "Neuhausen-Nymphenburg", "Moosach"]
    },
    "France": {
      "Paris": ["1st Arrondissement", "2nd Arrondissement", "3rd Arrondissement", "4th Arrondissement", "5th Arrondissement", "6th Arrondissement", "7th Arrondissement", "8th Arrondissement", "9th Arrondissement", "10th Arrondissement"],
      "Marseille": ["1st Sector", "2nd Sector", "3rd Sector", "4th Sector", "5th Sector", "6th Sector", "7th Sector", "8th Sector"],
      "Lyon": ["Lyon 1st", "Lyon 2nd", "Lyon 3rd", "Lyon 4th", "Lyon 5th", "Lyon 6th", "Lyon 7th", "Lyon 8th", "Lyon 9th"]
    }
  },
  "North America": {
    "United States": {
      "New York": ["Manhattan", "Brooklyn", "Queens", "The Bronx", "Staten Island"],
      "Los Angeles": ["Downtown LA", "Hollywood", "Santa Monica", "Beverly Hills", "West Hollywood", "Silver Lake", "Venice", "Brentwood", "Bel-Air", "Koreatown"],
      "Chicago": ["Loop", "North Side", "South Side", "West Side", "Lincoln Park", "Lakeview", "Wicker Park", "Logan Square", "Pilsen", "Chinatown"],
      "Houston": ["Downtown", "Midtown", "Montrose", "The Heights", "River Oaks", "Sugar Land", "Pearland", "Katy", "Woodlands", "Clear Lake"]
    },
    "Canada": {
      "Toronto": ["Downtown", "Scarborough", "North York", "Etobicoke", "York", "East York", "Old Toronto", "Metro Toronto"],
      "Montreal": ["Downtown", "Old Montreal", "Plateau", "Outremont", "Westmount", "NDG", "Hochelaga", "Rosemont"],
      "Vancouver": ["Downtown", "West End", "Yaletown", "Granville Island", "Chinatown", "Gastown", "Kitsilano", "Point Grey"]
    }
  }
};

// Emergency contacts by country
const emergencyContacts = {
  "South Korea": "112 (Police), 119 (Fire/Medical)",
  "Japan": "110 (Police), 119 (Fire/Medical)",
  "China": "110 (Police), 119 (Fire), 120 (Medical)",
  "India": "100 (Police), 101 (Fire), 102 (Medical)",
  "United Kingdom": "999",
  "Germany": "112",
  "France": "112",
  "Italy": "112",
  "Spain": "112",
  "United States": "911",
  "Canada": "911",
  "Mexico": "911",
  "Australia": "000",
  "Thailand": "191 (Police), 199 (Fire), 1669 (Medical)",
  "Vietnam": "113 (Police), 114 (Fire), 115 (Medical)",
  "Indonesia": "110 (Police), 113 (Fire), 118 (Medical)",
  "Malaysia": "999",
  "Philippines": "117",
  "Taiwan": "110 (Police), 119 (Fire/Medical)",
  "Bangladesh": "999",
  "Pakistan": "15 (Police), 16 (Fire), 1155 (Medical)",
  "Sri Lanka": "119 (Police), 110 (Fire), 1990 (Medical)",
  "Myanmar": "199 (Police), 191 (Fire), 192 (Medical)",
  "Cambodia": "117 (Police), 118 (Fire), 119 (Medical)",
  "Laos": "191 (Police), 190 (Fire), 195 (Medical)",
  "Nepal": "100 (Police), 101 (Fire), 102 (Medical)",
  "Mongolia": "102 (Police), 101 (Fire), 103 (Medical)",
  "Netherlands": "112",
  "Belgium": "112",
  "Switzerland": "112",
  "Austria": "112",
  "Sweden": "112",
  "Norway": "112",
  "Denmark": "112",
  "Finland": "112",
  "Poland": "112",
  "Czech Republic": "112",
  "Hungary": "112",
  "Romania": "112",
  "Bulgaria": "112",
  "Croatia": "112",
  "Greece": "112"
};

// Get all countries from a continent
function getCountries(continent) {
  return Object.keys(internationalRegions[continent] || {});
}

// Get all cities from a country
function getCities(continent, country) {
  const continentData = internationalRegions[continent];
  if (!continentData || !continentData[country]) return [];
  
  const countryData = continentData[country];
  if (Array.isArray(countryData)) {
    return countryData; // Old format support
  }
  return Object.keys(countryData); // New format with districts
}

// Get all districts from a city
function getDistricts(continent, country, city) {
  const continentData = internationalRegions[continent];
  if (!continentData || !continentData[country]) return [];
  
  const countryData = continentData[country];
  if (Array.isArray(countryData)) {
    return []; // Old format, no districts
  }
  
  const cityData = countryData[city];
  return Array.isArray(cityData) ? cityData : [];
}

// Get all continents
function getContinents() {
  return Object.keys(internationalRegions);
}

// Get emergency contact for country
function getEmergencyContact(country) {
  return emergencyContacts[country] || "112 (International standard)";
}