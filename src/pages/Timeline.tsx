import { timelineEvents } from "../data/timelineEvents";

export const Timeline = () => {
    return (
        <section className="py-24 px-6 min-h-screen bg-background-dark text-white">
            <div className="max-w-6xl mx-auto">

                <h2 className="text-4xl font-bold uppercase mb-20 text-center text-primary">
                    Línea Temporal Galáctica
                </h2>

                <div className="relative">

                    {/* Línea central */}
                    <div className="absolute left-1/2 -translate-x-1/2 h-full w-[2px] bg-primary/30"></div>

                    {timelineEvents.map((event, index) => {
                        const isLeft = index % 2 === 0;

                        return (
                            <div
                                key={index}
                                className={`mb-24 flex ${isLeft ? "justify-start" : "justify-end"
                                    } w-full`}
                            >
                                <div className="relative w-full md:w-5/12 group cursor-pointer">

                                    <div className="relative rounded-xl overflow-hidden border border-primary/20 transition-all duration-500 group-hover:shadow-[0_0_35px_rgba(0,229,255,0.6)]">

                                        {/* Imagen real */}
                                        <img
                                            src={event.image}
                                            className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                                        />

                                        {/* Overlay oscuro */}
                                        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-all duration-500"></div>

                                        {/* Contenido */}
                                        <div className="absolute inset-0 p-6 flex flex-col justify-end">

                                            <span className="text-xs text-primary uppercase tracking-widest">
                                                {event.year}
                                            </span>

                                            <h3 className="text-xl font-bold uppercase mt-1">
                                                {event.title}
                                            </h3>

                                            <div className="overflow-hidden max-h-0 opacity-0 group-hover:max-h-96 group-hover:opacity-100 transition-all duration-500">
                                                <p className="text-slate-200 text-sm mt-3 leading-relaxed">
                                                    {event.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Punto central */}
                                    <div className="absolute top-8 -right-10 md:-right-12 w-5 h-5 bg-primary rounded-full neon-glow"></div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};