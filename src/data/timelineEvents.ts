import type { TimelineEvent } from "../interfaces/TimelineEvent";

export const timelineEvents: TimelineEvent[] = [
    // ================= PREQUELS =================

    {
        year: "32 BBY",
        title: "The Phantom Menace",
        description:
            "The discovery of Anakin Skywalker marks the beginning of the Republic’s downfall and the secret rise of Darth Sidious.",
        era: "Prequel",
        movie: "Episode I",
        image: "/images/movies/phantom-menace.webp",
        characters: ["Qui-Gon Jinn", "Obi-Wan Kenobi", "Anakin Skywalker", "Darth Maul"],
    },
    {
        year: "22 BBY",
        title: "Attack of the Clones",
        description:
            "The Clone Wars begin. Anakin and Padmé fall in love as the Republic becomes militarized.",
        era: "Prequel",
        movie: "Episode II",
        image: "/images/movies/attack-clones.webp",
        characters: ["Anakin Skywalker", "Padmé Amidala", "Obi-Wan Kenobi", "Count Dooku"],
    },
    {
        year: "19 BBY",
        title: "Revenge of the Sith",
        description:
            "Anakin falls to the Dark Side and becomes Darth Vader. Order 66 destroys the Jedi, and the Galactic Empire rises.",
        era: "Prequel",
        movie: "Episode III",
        image: "/images/movies/revenge-sith.jpg",
        characters: ["Darth Vader", "Palpatine", "Obi-Wan Kenobi", "Yoda"],
    },

    // ================= ORIGINAL ERA =================

    {
        year: "0 BBY",
        title: "Rogue One: A Star Wars Story",
        description:
            "A group of rebels led by Jyn Erso steals the Death Star plans, giving hope to the Rebellion.",
        era: "Original",
        movie: "Rogue One",
        image: "/images/movies/rogue-one.webp",
        characters: ["Jyn Erso", "Cassian Andor", "K-2SO", "Darth Vader"],
    },
    {
        year: "0 BBY",
        title: "A New Hope",
        description:
            "Luke Skywalker begins his Jedi journey, and the Rebellion destroys the first Death Star.",
        era: "Original",
        movie: "Episode IV",
        image: "/images/movies/new-hope.webp",
        characters: ["Luke Skywalker", "Leia Organa", "Han Solo", "Darth Vader"],
    },
    {
        year: "3 ABY",
        title: "The Empire Strikes Back",
        description:
            "The Empire gains the upper hand. Vader reveals a truth to Luke that will change the galaxy’s destiny.",
        era: "Original",
        movie: "Episode V",
        image: "/images/movies/empire-strikes-back.webp",
        characters: ["Luke Skywalker", "Darth Vader", "Yoda", "Han Solo"],
    },
    {
        year: "4 ABY",
        title: "Return of the Jedi",
        description:
            "The Rebellion defeats the Empire. Darth Vader is redeemed, and the Emperor falls.",
        era: "Original",
        movie: "Episode VI",
        image: "/images/movies/return-jedi.webp",
        characters: ["Luke Skywalker", "Darth Vader", "Palpatine", "Leia Organa"],
    },

    // ================= SEQUELS =================

    {
        year: "34 ABY",
        title: "The Force Awakens",
        description:
            "The First Order rises from the ashes of the Empire. Rey discovers her connection to the Force.",
        era: "Sequel",
        movie: "Episode VII",
        image: "/images/movies/force-awakens.webp",
        characters: ["Rey", "Kylo Ren", "Finn", "Han Solo"],
    },
    {
        year: "34 ABY",
        title: "The Last Jedi",
        description:
            "Luke confronts his past while the Resistance struggles to survive against the First Order.",
        era: "Sequel",
        movie: "Episode VIII",
        image: "/images/movies/last-jedi.webp",
        characters: ["Rey", "Luke Skywalker", "Kylo Ren", "Leia Organa"],
    },
    {
        year: "35 ABY",
        title: "The Rise of Skywalker",
        description:
            "The Emperor returns. Rey confronts her lineage as the galaxy fights its final battle.",
        era: "Sequel",
        movie: "Episode IX",
        image: "/images/movies/rise-skywalker.webp",
        characters: ["Rey", "Kylo Ren", "Palpatine", "Finn"],
    },
];