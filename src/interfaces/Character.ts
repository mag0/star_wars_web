export interface Character {
    id: number;
    name: string;
    role: string;
    species: string;
    affiliation: string;
    homeworld: string;
    status: "Alive" | "Deceased" | "Unknown";
    image: string;
}