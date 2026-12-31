"use client";

import { useState, useEffect } from "react";
import { mockUsers, User, calculateDistance } from "@/lib/mockUsers";

export default function Home() {
  const [currentUserLocation, setCurrentUserLocation] = useState<{lat: number; lng: number} | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [nearbyUsers, setNearbyUsers] = useState<(User & {distance: number})[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [matches, setMatches] = useState<User[]>([]);
  const [view, setView] = useState<"discover" | "matches" | "profile">("discover");
  const [filters, setFilters] = useState({ maxDistance: 50, minAge: 18, maxAge: 40, county: "" });

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          setLocationError("Location access denied. Using Nairobi center for demo.");
          setCurrentUserLocation({ lat: -1.286389, lng: 36.817223 }); // Nairobi
        }
      );
    } else {
      setLocationError("Geolocation not supported. Using Nairobi center.");
      setCurrentUserLocation({ lat: -1.286389, lng: 36.817223 });
    }
  }, []);

  useEffect(() => {
    if (currentUserLocation) {
      const withDistance = mockUsers.map(user => ({
        ...user,
        distance: calculateDistance(
          currentUserLocation.lat,
          currentUserLocation.lng,
          user.lat,
          user.lng
        )
      })).filter(user => 
        user.distance <= filters.maxDistance &&
        user.age >= filters.minAge &&
        user.age <= filters.maxAge &&
        (filters.county === "" || user.county.toLowerCase().includes(filters.county.toLowerCase()))
      ).sort((a, b) => a.distance - b.distance);
      setNearbyUsers(withDistance);
      setCurrentIndex(0);
    }
  }, [currentUserLocation, filters]);

  const handleSwipe = (liked: boolean) => {
    if (liked && nearbyUsers[currentIndex]) {
      setMatches(prev => [...prev, nearbyUsers[currentIndex]]);
    }
    setCurrentIndex(prev => prev + 1);
  };

  const currentProfile = nearbyUsers[currentIndex];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-amber-700 text-white">
      <header className="p-4 flex justify-between items-center bg-black/30 backdrop-blur">
        <h1 className="text-2xl font-bold">KenyaConnect 🇰🇪</h1>
        <nav className="space-x-4">
          <button onClick={() => setView("discover")} className={view === "discover" ? "underline" : ""}>Discover</button>
          <button onClick={() => setView("matches")} className={view === "matches" ? "underline" : ""}>Matches ({matches.length})</button>
          <button onClick={() => setView("profile")} className={view === "profile" ? "underline" : ""}>Profile</button>
        </nav>
      </header>

      <main className="container mx-auto p-4 max-w-md">
        {locationError && <p className="bg-yellow-600/50 p-2 rounded mb-4 text-sm">{locationError}</p>}

        {view === "discover" && (
          <div>
            <div className="mb-4 bg-black/20 p-3 rounded">
              <h3 className="font-semibold mb-2">Filters</h3>
              <label className="block text-sm">Max Distance (km): {filters.maxDistance}
                <input type="range" min="5" max="200" value={filters.maxDistance} onChange={e => setFilters({...filters, maxDistance: +e.target.value})} className="w-full" />
              </label>
              <label className="block text-sm mt-2">County: 
                <input type="text" placeholder="e.g. Nairobi" value={filters.county} onChange={e => setFilters({...filters, county: e.target.value})} className="ml-2 text-black px-2 py-1 rounded" />
              </label>
            </div>

            {currentProfile ? (
              <div className="bg-white/10 backdrop-blur rounded-2xl overflow-hidden shadow-xl">
                <img src={currentProfile.photos[0]} alt={currentProfile.name} className="w-full h-96 object-cover" />
                <div className="p-4">
                  <h2 className="text-2xl font-bold">{currentProfile.name}, {currentProfile.age}</h2>
                  <p className="text-emerald-300">{currentProfile.town}, {currentProfile.county} • {currentProfile.distance.toFixed(1)} km away</p>
                  <p className="mt-2">{currentProfile.bio}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {currentProfile.interests.map(i => <span key={i} className="bg-emerald-600/50 px-2 py-1 rounded text-xs">{i}</span>)}
                  </div>
                  <p className="text-sm mt-2">Tribe: {currentProfile.tribe} | Religion: {currentProfile.religion} | Mode: {currentProfile.mode}</p>
                  <div className="flex justify-around mt-6">
                    <button onClick={() => handleSwipe(false)} className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-full text-xl">✕ Pass</button>
                    <button onClick={() => handleSwipe(true)} className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-full text-xl">♥ Like</button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-center py-20">No more nearby profiles. Try adjusting filters or check back later!</p>
            )}
          </div>
        )}

        {view === "matches" && (
          <div>
            <h2 className="text-xl font-bold mb-4">Your Matches</h2>
            {matches.length === 0 ? <p>No matches yet. Start swiping!</p> : (
              matches.map(m => (
                <div key={m.id} className="bg-white/10 p-3 rounded mb-2 flex items-center">
                  <img src={m.photos[0]} className="w-16 h-16 rounded-full object-cover mr-3" />
                  <div>
                    <p className="font-semibold">{m.name}, {m.age}</p>
                    <p className="text-sm">{m.town}, {m.county}</p>
                    <button className="text-emerald-300 text-sm">Chat (demo)</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {view === "profile" && (
          <div className="bg-white/10 p-4 rounded">
            <h2 className="text-xl font-bold mb-2">Your Profile (Demo)</h2>
            <p>Location-based matching for Kenya.</p>
            <p className="mt-2">Features: GPS nearby, county filters, Sheng vibes, M-Pesa ready premium.</p>
            <p className="mt-4 text-sm">This is an MVP demo. Real auth, real-time chat (Ably/Socket), photo uploads, safety reports to be added.</p>
          </div>
        )}
      </main>

      <footer className="text-center p-4 text-sm opacity-70">
        KenyaConnect - Location-based dating for Kenyans. Built with Next.js & Netlify.
      </footer>
    </div>
  );
}
