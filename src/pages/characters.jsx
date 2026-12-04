import { useState } from "react";
import { Link } from "react-router";
import CharacterCard from "../components/CharacterCard";

const elementsList = [
    { key: "Fire", label: "Pyro", icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Fire.png" },
    { key: "Water", label: "Hydro", icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Water.png" },
    { key: "Grass", label: "Dendro", icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Grass.png" },
    { key: "Electric", label: "Electro", icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Electric.png" },
    { key: "Wind", label: "Anemo", icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Wind.png" },
    { key: "Ice", label: "Cryo", icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Ice.png" },
    { key: "Rock", label: "Geo", icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Rock.png" }
];

const weaponsList = [
    { key: "WEAPON_SWORD_ONE_HAND", label: "Espada ligera", icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Sword_Blunt.png" },
    { key: "WEAPON_CLAYMORE", label: "Mandoble", icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Claymore_Aniki.png" },
    { key: "WEAPON_BOW", label: "Arco", icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Bow_Hunters.png" },
    { key: "WEAPON_CATALYST", label: "Catalizador", icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Catalyst_Apprentice.png" },
    { key: "WEAPON_POLE", label: "Lanza", icon: "https://gi.yatta.moe/assets/UI/UI_EquipIcon_Pole_Gewalt.png" }
];

const regionsList = [
    { key: "all", label: "Región (Todas)" },
    { key: "MONDSTADT", label: "Mondstadt" },
    { key: "LIYUE", label: "Liyue" },
    { key: "INAZUMA", label: "Inazuma" },
    { key: "SUMERU", label: "Sumeru" },
    { key: "FONTAINE", label: "Fontaine" },
    { key: "NATLAN", label: "Natlan" },
    { key: "NODKRAI", label: "Nod-Krai" },
    { key: "SNEZHNAYA", label: "Snezhnaya" }
];

const CharactersPage = ({
    characters = [],
    filter = "",
    setFilter,
    loading = false,
    error = null
}) => {
    const [selectedElement, setSelectedElement] = useState("");
    const [selectedWeapon, setSelectedWeapon] = useState("");
    const [selectedRank, setSelectedRank] = useState(0);
    const [selectedRegion, setSelectedRegion] = useState("all");

    const toggleFilter = (current, value, setter) => {
        setter(current === value ? "" : value);
    };

    const resetFilters = () => {
        setSelectedElement("");
        setSelectedWeapon("");
        setSelectedRank(0);
        setSelectedRegion("all");
        if (setFilter) setFilter("");
    };

    const filteredCharacters = characters.filter((character) => {
        const matchesName = character.name?.toLowerCase().includes(filter.toLowerCase());
        const matchesElement = !selectedElement || character.element === selectedElement;
        const matchesWeapon = !selectedWeapon || character.weaponType === selectedWeapon;
        const matchesRank = !selectedRank || character.rank === selectedRank;
        const normalizedRegion = character.region?.toUpperCase().replace(/[-_\s]/g, "") || "";
        const matchesRegion =
            selectedRegion === "all" ||
            normalizedRegion.includes(selectedRegion);

        return matchesName && matchesElement && matchesWeapon && matchesRank && matchesRegion;
    });

    const hasActiveFilters =
        Boolean(filter) ||
        Boolean(selectedElement) ||
        Boolean(selectedWeapon) ||
        selectedRank !== 0 ||
        selectedRegion !== "all";

    return (
        <div className="max-w-[1200px] mx-auto pt-6 pb-16 px-4">
            <div className="text-xs sm:text-sm text-[#9ea8c2] mb-2 flex items-center gap-2">
                <Link to="/" className="hover:text-[#f3e5c0] transition-colors">
                    Inicio
                </Link>
                <span>/</span>
                <span className="text-[#ece5d8]">Galería de personajes</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#e5c17b] text-left tracking-wide">
                    Galería de personajes
                </h1>

                <input
                    type="text"
                    value={filter}
                    onChange={(e) => setFilter && setFilter(e.target.value)}
                    placeholder="Buscar personaje..."
                    className="w-full sm:w-72 px-4 py-2 rounded-full bg-[#171d2e] border border-[#d3bc8e]/30 text-sm text-white placeholder-[#9ea8c2] focus:outline-none focus:border-[#f3e5c0]"
                />
            </div>

            <div className="space-y-4 pb-6 mb-8 border-b border-[#d3bc8e]/20">
                <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                    <span className="w-32 text-xs sm:text-sm text-[#9ea8c2] font-medium">
                        Tipo elemental
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                        {elementsList.map((el) => {
                            const active = selectedElement === el.key;
                            return (
                                <button
                                    key={el.key}
                                    type="button"
                                    title={el.label}
                                    onClick={() => toggleFilter(selectedElement, el.key, setSelectedElement)}
                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all border ${
                                        active
                                            ? "bg-[#2e3852] border-[#f3e5c0] scale-110 shadow-md"
                                            : "bg-[#1d2438] border-transparent hover:border-[#d3bc8e]/40 opacity-80 hover:opacity-100"
                                    }`}
                                >
                                    <img src={el.icon} alt={el.label} className="w-5 h-5 object-contain" />
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                    <span className="w-32 text-xs sm:text-sm text-[#9ea8c2] font-medium">
                        Arma
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                        {weaponsList.map((wp) => {
                            const active = selectedWeapon === wp.key;
                            return (
                                <button
                                    key={wp.key}
                                    type="button"
                                    title={wp.label}
                                    onClick={() => toggleFilter(selectedWeapon, wp.key, setSelectedWeapon)}
                                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all border ${
                                        active
                                            ? "bg-[#2e3852] border-[#f3e5c0] scale-110 shadow-md"
                                            : "bg-[#1d2438] border-transparent hover:border-[#d3bc8e]/40 opacity-80 hover:opacity-100"
                                    }`}
                                >
                                    <img src={wp.icon} alt={wp.label} className="w-6 h-6 object-contain brightness-125" />
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                    <span className="w-32 text-xs sm:text-sm text-[#9ea8c2] font-medium">
                        Calidad
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                        {[5, 4].map((stars) => {
                            const active = selectedRank === stars;
                            return (
                                <button
                                    key={stars}
                                    type="button"
                                    onClick={() => setSelectedRank(active ? 0 : stars)}
                                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm tracking-widest transition-all border ${
                                        active
                                            ? "bg-[#2e3852] border-[#f3e5c0] text-[#f5b942] shadow-md"
                                            : "bg-[#1d2438] border-transparent text-[#e5a93c] hover:border-[#d3bc8e]/40"
                                    }`}
                                >
                                    {"★".repeat(stars)}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                    <span className="w-32 text-xs sm:text-sm text-[#9ea8c2] font-medium">
                        Otros filtros
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                        <select
                            value={selectedRegion}
                            onChange={(e) => setSelectedRegion(e.target.value)}
                            className="px-4 py-2 rounded-full bg-[#1d2438] border border-[#d3bc8e]/25 text-xs sm:text-sm text-[#ece5d8] focus:outline-none focus:border-[#f3e5c0]"
                        >
                            {regionsList.map((reg) => (
                                <option key={reg.key} value={reg.key}>
                                    {reg.label}
                                </option>
                            ))}
                        </select>

                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="px-4 py-2 rounded-full bg-[#d3bc8e]/15 border border-[#d3bc8e]/40 text-xs text-[#f3e5c0] hover:bg-[#d3bc8e]/25 transition-colors"
                            >
                                Limpiar filtros
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {loading && <p className="text-center text-[#d3bc8e] py-10">Cargando personajes...</p>}
            {error && <div className="text-center text-red-400 py-10">{error}</div>}

            {!loading && !error && (
                <>
                    <p className="text-xs text-[#9ea8c2] mb-4">
                        Mostrando {filteredCharacters.length} personajes
                    </p>

                    <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
                        {filteredCharacters.map((character) => (
                            <CharacterCard character={character} key={character.id} />
                        ))}
                    </main>
                </>
            )}
        </div>
    );
};

export default CharactersPage;