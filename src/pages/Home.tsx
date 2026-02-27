import { useNavigate } from "react-router-dom";

export const Home = () => {

    const navigate = useNavigate();

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-background-dark">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
            </div>

            <div className="relative z-10 text-center max-w-4xl px-4">
                <p className="text-primary tracking-[0.3em] uppercase mb-6 opacity-80">
                    A long time ago in a galaxy far, far away...
                </p>

                <h1 className="text-6xl md:text-8xl font-bold uppercase bg-gradient-to-b from-white to-primary/50 bg-clip-text text-transparent mb-10">
                    Explora el Hiperespacio
                </h1>

                <button onClick={() => navigate("/factions")} className="px-10 py-5 border-2 border-primary text-primary neon-glow hover:bg-primary hover:text-background-dark transition uppercase tracking-widest">
                    Explorar la Galaxia
                </button>
            </div>
        </section>
    );
};