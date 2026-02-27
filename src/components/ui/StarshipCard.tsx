import type { Starship } from "../../interfaces/Starship";

interface Props {
    starship: Starship;
}

export const StarshipCard = ({ starship }: Props) => {
    return (
        <div className="relative bg-black/60 border border-primary/30 rounded-xl overflow-hidden hover:scale-105 transition-all duration-300 backdrop-blur-md">

            <img
                src={starship.image}
                className="w-full h-48 object-cover opacity-80"
            />

            <div className="p-4 space-y-2">
                <h3 className="text-lg font-bold text-primary">
                    {starship.name}
                </h3>

                <p className="text-xs text-gray-400 uppercase">
                    {starship.model}
                </p>

                <div className="text-sm space-y-1">
                    <p><span className="text-primary">Class:</span> {starship.class}</p>
                    <p><span className="text-primary">Crew:</span> {starship.crew}</p>
                    <p><span className="text-primary">Hyperdrive:</span> {starship.hyperdriveRating}</p>
                </div>
            </div>
        </div>
    );
};