

import { useState, useEffect } from "react";
import { Routes, Route } from "react-router";
import HomePage from "./pages/home";
import AboutPage from "./pages/about";
import NotFoundPage from "./pages/not-found";
import CharacterDetailsPage from "./pages/detalles";
import WeaponsPage from "./pages/weapons";
import WeaponDetailsPage from "./pages/weapon-details";
import CharactersPage from "./pages/characters";
import Header from "./components/Header";
import fondoApp from "/images/fondoapp.png";

const API_URL = "https://gi.yatta.moe/api/v2/es/avatar";

const App = () => {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [limit, setLimit] = useState(10);
    const [filter, setFilter] = useState("");

    useEffect(() => {
        fetch(API_URL)
            .then((res) => {
                if (!res.ok) throw new Error("Error al cargar los personajes");
                return res.json();
            })
            .then((data) => {
                setCharacters(Object.values(data.data.items));
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    return (
        <div className="relative min-h-screen bg-[#131826] text-[#ece5d8]">
            <Header setFilter={setFilter} />

            <div className="pointer-events-none select-none absolute inset-x-0 top-20 h-[460px] overflow-hidden z-0">
                <img
                    src={fondoApp}
                    alt=""
                    className="w-full h-full object-cover object-top opacity-45"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#131826]/30 via-[#131826]/70 to-[#131826]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#131826] via-transparent to-[#131826]" />
            </div>

            <div className="relative z-10">
                <Routes>
                    <Route
                        path="/"
                        element={
                            <HomePage
                                characters={characters}
                                filter={filter}
                                setFilter={setFilter}
                                limit={limit}
                                setLimit={setLimit}
                                loading={loading}
                                error={error}
                            />
                        }
                    />
                    <Route path="/weapons" element={<WeaponsPage />} />
                    <Route path="/weapon/:id" element={<WeaponDetailsPage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route
                        path="/characters"
                        element={
                            <CharactersPage
                                characters={characters}
                                filter={filter}
                                setFilter={setFilter}
                                limit={limit}
                                setLimit={setLimit}
                                loading={loading}
                                error={error}
                            />
                        }
                    />
                    <Route path="/character/:id" element={<CharacterDetailsPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </div>
        </div>
    );
};

export default App;