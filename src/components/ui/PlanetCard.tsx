import type { Planet } from "../../interfaces/Planet";

interface Props {
    planet: Planet;
}

export const PlanetCard = ({ planet }: Props) => {
    return (
        <div className="group relative rounded-2xl overflow-hidden shadow-xl hover:shadow-primary/40 transition-all duration-300">

            <img
                src={planet.image}
                className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
            />

            <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6">

                <h3 className="text-2xl font-bold text-white">
                    {planet.name}
                </h3>

                <div className="text-sm text-gray-300 mt-2 space-y-1">
                    <p><span className="text-primary">Climate:</span> {planet.climate}</p>
                    <p><span className="text-primary">Terrain:</span> {planet.terrain}</p>
                    <p><span className="text-primary">Population:</span> {planet.population}</p>
                </div>

            </div>
        </div>
    );
};