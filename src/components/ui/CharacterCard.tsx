import type { Character } from "../../interfaces/Character";

interface Props {
    character: Character;
}

export const CharacterCard = ({ character }: Props) => {
    return (
        <div className="group relative glass-panel rounded-xl overflow-hidden aspect-[3/4] hover:-translate-y-2 transition-all">

            <div className="absolute inset-0 hologram-effect opacity-30"></div>

            <img
                src={character.image}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 opacity-60 group-hover:opacity-100"
            />

            {/* INFO BASE */}
            <div className="absolute bottom-0 p-6 bg-gradient-to-t from-background-dark via-background-dark/90 to-transparent w-full transition-all duration-500">

                <p className="text-xs text-primary uppercase tracking-widest">
                    {character.role}
                </p>

                <h3 className="text-xl font-bold uppercase italic">
                    {character.name}
                </h3>

                {/* INFO EXTRA EN HOVER */}
                <div className="max-h-0 overflow-hidden group-hover:max-h-40 transition-all duration-500 text-sm mt-2 space-y-1 opacity-0 group-hover:opacity-100">
                    <p><span className="text-primary">Species:</span> {character.species}</p>
                    <p><span className="text-primary">Affiliation:</span> {character.affiliation}</p>
                    <p><span className="text-primary">Homeworld:</span> {character.homeworld}</p>
                    <p><span className="text-primary">Status:</span> {character.status}</p>
                </div>

            </div>
        </div>
    );
};