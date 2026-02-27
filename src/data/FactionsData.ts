export type Alignment = "light" | "dark";

export interface FactionInfo {
    alignment: Alignment;
    title: string;
    description: string;
    philosophy: string;
    color: string;
    subFactions: string[];
    keyFigures: string[];
    iconicShips: string[];
}

export const factionsData: Record<Alignment, FactionInfo> = {
    light: {
        alignment: "light",
        title: "Light Side",
        description:
            "Defenders of balance, justice, and peace throughout the galaxy.",
        philosophy:
            "The Jedi seek harmony with the Force, mastering their emotions and acting with compassion and discipline.",
        color: "primary",
        subFactions: [
            "Jedi Order",
            "Galactic Republic",
            "Rebel Alliance",
            "New Republic",
        ],
        keyFigures: [
            "Luke Skywalker",
            "Yoda",
            "Obi-Wan Kenobi",
            "Leia Organa",
        ],
        iconicShips: [
            "X-Wing",
            "Millennium Falcon",
            "CR90 Corvette",
        ],
    },

    dark: {
        alignment: "dark",
        title: "Dark Side",
        description:
            "Domination, absolute power, and control through fear.",
        philosophy:
            "The Sith embrace passion, ambition, and strength as the true path to power.",
        color: "red-500",
        subFactions: [
            "Sith Order",
            "Galactic Empire",
            "First Order",
        ],
        keyFigures: [
            "Darth Vader",
            "Palpatine",
            "Kylo Ren",
            "Supreme Leader Snoke",
        ],
        iconicShips: [
            "Star Destroyer",
            "TIE Fighter",
            "Death Star",
        ],
    },
};