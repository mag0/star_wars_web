import { NavLink, Link } from "react-router-dom";
import { useState } from "react";

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const linkStyle =
        "block py-2 uppercase tracking-wider transition hover:text-primary";

    const handleClose = () => setIsOpen(false);

    return (
        <header className="fixed top-0 w-full z-50 border-b border-primary/10 bg-background-dark/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                {/* Logo */}
                <Link
                    to="/"
                    onClick={handleClose}
                    className="text-primary font-bold tracking-widest uppercase text-xl"
                >
                    Star Wars
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-8 text-sm">
                    {[
                        { to: "/characters", label: "Characters" },
                        { to: "/planets", label: "Planets" },
                        { to: "/starships", label: "Starships" },
                        { to: "/timeline", label: "Timeline" },
                        { to: "/factions", label: "Factions" },
                    ].map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `uppercase tracking-wider transition hover:text-primary ${isActive ? "text-primary neon-glow" : ""
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Mobile Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden flex flex-col gap-1"
                >
                    <span
                        className={`w-6 h-[2px] bg-primary transition-all ${isOpen ? "rotate-45 translate-y-[6px]" : ""
                            }`}
                    />
                    <span
                        className={`w-6 h-[2px] bg-primary transition-all ${isOpen ? "opacity-0" : ""
                            }`}
                    />
                    <span
                        className={`w-6 h-[2px] bg-primary transition-all ${isOpen ? "-rotate-45 -translate-y-[6px]" : ""
                            }`}
                    />
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-500 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    } bg-background-dark border-t border-primary/10`}
            >
                <div className="px-6 py-6 space-y-4 text-sm">
                    {[
                        { to: "/characters", label: "Characters" },
                        { to: "/planets", label: "Planets" },
                        { to: "/starships", label: "Starships" },
                        { to: "/timeline", label: "Timeline" },
                        { to: "/factions", label: "Factions" },
                    ].map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            onClick={handleClose}
                            className={({ isActive }) =>
                                `${linkStyle} ${isActive ? "text-primary neon-glow" : ""
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </div>
            </div>
        </header>
    );
};