import { useState } from "react";
import { factionsData, type Alignment } from "../data/factionsData";

export const Factions = () => {
    const [activeSide, setActiveSide] = useState<Alignment | null>(null);

    const faction = activeSide ? factionsData[activeSide] : null;

    return (
        <section className="min-h-screen bg-background-dark text-white py-24 px-6">
            <div className="max-w-7xl mx-auto">

                <h2 className="text-4xl font-bold uppercase text-center mb-16 text-primary">
                    Panel de Inteligencia Galáctica
                </h2>

                {/* Selector */}
                <div className="grid md:grid-cols-2 gap-8 mb-16">

                    {/* Light Side */}
                    <div
                        onClick={() => setActiveSide("light")}
                        className={`cursor-pointer p-12 rounded-2xl glass-panel transition-all duration-300 hover:scale-105 ${activeSide === "light"
                                ? "shadow-[0_0_40px_rgba(0,229,255,0.6)]"
                                : ""
                            }`}
                    >
                        <h3 className="text-3xl font-bold uppercase text-primary mb-4">
                            Lado Luminoso
                        </h3>
                        <p className="text-slate-300">
                            Justicia, equilibrio y esperanza.
                        </p>
                    </div>

                    {/* Dark Side */}
                    <div
                        onClick={() => setActiveSide("dark")}
                        className={`cursor-pointer p-12 rounded-2xl glass-panel transition-all duration-300 hover:scale-105 ${activeSide === "dark"
                                ? "shadow-[0_0_40px_rgba(255,0,0,0.6)]"
                                : ""
                            }`}
                    >
                        <h3 className="text-3xl font-bold uppercase text-red-500 mb-4">
                            Lado Oscuro
                        </h3>
                        <p className="text-slate-300">
                            Poder, ambición y dominación.
                        </p>
                    </div>
                </div>

                {/* Panel dinámico */}
                {faction && (
                    <div className="glass-panel rounded-2xl p-10 animate-fade-in">

                        <h3
                            className={`text-3xl font-bold uppercase mb-6 ${faction.alignment === "light"
                                    ? "text-primary"
                                    : "text-red-500"
                                }`}
                        >
                            {faction.title}
                        </h3>

                        <p className="text-slate-300 mb-6">
                            {faction.description}
                        </p>

                        <p className="text-slate-400 italic mb-10">
                            {faction.philosophy}
                        </p>

                        <div className="grid md:grid-cols-3 gap-8">

                            <div>
                                <h4 className="uppercase text-sm tracking-widest mb-4 text-slate-400">
                                    Facciones Internas
                                </h4>
                                <ul className="space-y-2">
                                    {faction.subFactions.map((sub) => (
                                        <li key={sub} className="text-lg">
                                            {sub}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="uppercase text-sm tracking-widest mb-4 text-slate-400">
                                    Figuras Clave
                                </h4>
                                <ul className="space-y-2">
                                    {faction.keyFigures.map((char) => (
                                        <li key={char} className="text-lg">
                                            {char}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h4 className="uppercase text-sm tracking-widest mb-4 text-slate-400">
                                    Naves Icónicas
                                </h4>
                                <ul className="space-y-2">
                                    {faction.iconicShips.map((ship) => (
                                        <li key={ship} className="text-lg">
                                            {ship}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                        </div>
                    </div>
                )}

            </div>
        </section>
    );
};