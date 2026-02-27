export interface TimelineEvent {
    year: string;
    title: string;
    description: string;
    era: "Prequel" | "Original" | "Sequel";
    movie: string;
    image: string;
    characters: string[];
}