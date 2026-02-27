import { planets } from "../data/planets";
import { PlanetCard } from "../components/ui/PlanetCard";

export const Planets = () => {
    return (
        <section className="py-24 bg-primary/5 min-h-screen">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div className="max-w-xl">
                        <h2 className="text-4xl font-bold uppercase tracking-tight mb-4">
                            Explorador de Sistemas
                        </h2>
                        <p className="text-slate-400">
                            Navega por los mundos más emblemáticos de la galaxia.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {planets.map((planet) => (
                        <PlanetCard key={planet.id} planet={planet} />
                    ))}
                </div>
            </div>
        </section>
    );
};