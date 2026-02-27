import { Link } from "react-router-dom";

export const Footer = () => {
    return (
        <footer className="relative mt-24 border-t border-primary/20 bg-background-dark">

            {/* Top Glow Line */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-primary shadow-[0_0_15px_#00e5ff]" />

            <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12 text-sm text-gray-300">

                {/* Brand */}
                <div className="space-y-4">
                    <h3 className="text-primary text-lg font-display tracking-widest">
                        GALACTIC ARCHIVES
                    </h3>

                    <p className="text-gray-400 leading-relaxed">
                        An interactive exploration platform of the Star Wars universe.
                        Access imperial records, rebellion intelligence and classified
                        galactic archives.
                    </p>
                </div>

                {/* Navigation */}
                <div className="space-y-4">
                    <h4 className="text-primary font-semibold tracking-wide">
                        Navigation
                    </h4>

                    <ul className="space-y-2">
                        <li>
                            <Link
                                to="/characters"
                                className="hover:text-primary transition-colors"
                            >
                                Characters
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/planets"
                                className="hover:text-primary transition-colors"
                            >
                                Planets
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/starships"
                                className="hover:text-primary transition-colors"
                            >
                                Starships
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/timeline"
                                className="hover:text-primary transition-colors"
                            >
                                Timeline
                            </Link>
                        </li>

                        <li>
                            <Link
                                to="/factions"
                                className="hover:text-primary transition-colors"
                            >
                                Factions
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* System Info */}
                <div className="space-y-4">
                    <h4 className="text-primary font-semibold tracking-wide">
                        System Status
                    </h4>

                    <div className="space-y-2 text-gray-400">
                        <p>Version 2.0.1</p>
                        <p>Galactic Database Synced</p>
                        <p className="text-xs text-gray-500">
                            Inspired by the Star Wars universe.
                            Conceptual project — not officially affiliated.
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom */}
            <div className="border-t border-primary/10 py-6 text-center text-xs text-gray-500">
                © {new Date().getFullYear()} Galactic Archives — All systems operational.
            </div>
        </footer>
    );
};