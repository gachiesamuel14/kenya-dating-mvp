export interface User {
  id: string;
  name: string;
  age: number;
  gender: string;
  bio: string;
  county: string;
  town: string;
  interests: string[];
  religion: string;
  tribe: string;
  photos: string[];
  lat: number;
  lng: number;
  mode: string; // student, professional, church
}

export const mockUsers: User[] = [
  {
    id: "1",
    name: "Amina Wanjiku",
    age: 26,
    gender: "Female",
    bio: "Love hiking in Karura, coffee, and Sheng banter. Looking for genuine connection.",
    county: "Nairobi",
    town: "Westlands",
    interests: ["Hiking", "Coffee", "Music", "Travel"],
    religion: "Christian",
    tribe: "Kikuyu",
    photos: ["https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"],
    lat: -1.267, lng: 36.812,
    mode: "professional"
  },
  {
    id: "2",
    name: "Kamau Otieno",
    age: 28,
    gender: "Male",
    bio: "Software engineer by day, football fan by night. M-Pesa ready for dates!",
    county: "Nairobi",
    town: "Kilimani",
    interests: ["Tech", "Football", "Food", "Movies"],
    religion: "Christian",
    tribe: "Luo",
    photos: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"],
    lat: -1.292, lng: 36.785,
    mode: "professional"
  },
  {
    id: "3",
    name: "Fatuma Hassan",
    age: 24,
    gender: "Female",
    bio: "Student at UoN, love Swahili poetry and beach vibes in Mombasa.",
    county: "Mombasa",
    town: "Nyali",
    interests: ["Poetry", "Beach", "Cooking", "Reading"],
    religion: "Muslim",
    tribe: "Swahili",
    photos: ["https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"],
    lat: -4.043, lng: 39.668,
    mode: "student"
  },
  {
    id: "4",
    name: "Brian Kipchoge",
    age: 30,
    gender: "Male",
    bio: "Runner and nature lover from Eldoret. Church-going, looking for marriage-minded.",
    county: "Uasin Gishu",
    town: "Eldoret",
    interests: ["Running", "Nature", "Church", "Family"],
    religion: "Christian",
    tribe: "Kalenjin",
    photos: ["https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"],
    lat: 0.514, lng: 35.269,
    mode: "church"
  },
  {
    id: "5",
    name: "Wanjiku Njeri",
    age: 27,
    gender: "Female",
    bio: "Entrepreneur in Kisumu. Love lake views, ugali, and good conversation.",
    county: "Kisumu",
    town: "Kisumu",
    interests: ["Business", "Food", "Travel", "Dancing"],
    religion: "Christian",
    tribe: "Kikuyu",
    photos: ["https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400"],
    lat: -0.091, lng: 34.768,
    mode: "professional"
  },
  {
    id: "6",
    name: "Ali Mwangi",
    age: 25,
    gender: "Male",
    bio: "Student in Kiambu. Sheng speaker, music producer on the side.",
    county: "Kiambu",
    town: "Thika",
    interests: ["Music", "Production", "Parties", "Sports"],
    religion: "Christian",
    tribe: "Kikuyu",
    photos: ["https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400"],
    lat: -1.033, lng: 37.069,
    mode: "student"
  }
];

// Haversine distance in km
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}
