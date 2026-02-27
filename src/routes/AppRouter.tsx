import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MainLayout } from "../components/layout/MainLayout";
import { Home } from "../pages/Home";
import { Characters } from "../pages/Characters";
import { Planets } from "../pages/Planets";
import { Factions } from "../pages/Factions";
import { Timeline } from "../pages/Timeline";
import { Starships } from "../pages/Starships";

export const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/characters" element={<Characters />} />
                    <Route path="/planets" element={<Planets />} />
                    <Route path="/starships" element={<Starships />} />
                    <Route path="/factions" element={<Factions />} />
                    <Route path="/timeline" element={<Timeline />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};