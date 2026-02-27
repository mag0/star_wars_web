import { useState } from "react";
import { StarshipCard } from "../components/ui/StarshipCard";
import type { Starship } from "../interfaces/Starship";
import { starships } from "../data/starships";

export const Starships = () => {
    const [search, setSearch] = useState("");

    const filteredStarships = starships.filter((ship: Starship) =>
        ship.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen px-8 py-16 bg-background-dark text-white">

            {/* HEADER */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold uppercase tracking-widest text-primary">
                    Galactic Fleet
                </h1>
                <p className="text-gray-400 mt-2">
                    Explore the most iconic ships of the galaxy
                </p>
            </div>

            {/* SEARCH BAR */}
            <div className="max-w-md mx-auto mb-12">
                <input
                    type="text"
                    placeholder="Search starship..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                />
            </div>

            {/* GRID */}
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredStarships.map((ship) => (
                    <StarshipCard key={ship.id} starship={ship} />
                ))}
            </div>

            {/* EMPTY STATE */}
            {filteredStarships.length === 0 && (
                <p className="text-center text-gray-500 mt-12">
                    No starships found in the archives...
                </p>
            )}
        </div>
    );
};