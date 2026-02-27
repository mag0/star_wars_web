import { CharacterCard } from "../components/ui/CharacterCard";
import { characters } from "../data/characters";

export const Characters = () => {

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto w-full">
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h2 className="text-3xl font-bold uppercase tracking-tight mb-2">
                        Registros Holográficos
                    </h2>
                    <div className="h-1 w-24 bg-primary rounded-full"></div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {characters.map((character) => (
                    <CharacterCard key={character.id} character={character} />
                ))}
            </div>
        </section>
    );
};