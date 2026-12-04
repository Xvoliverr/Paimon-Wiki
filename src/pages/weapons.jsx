import { useState, useEffect } from "react";
import { Link } from "react-router";
import WeaponCard from "../components/WeaponCard";

const subStatsList = [
    { key: "all", label: "Atributos secundarios" },
    { key: "FIGHT_PROP_ATTACK_PERCENT", label: "ATQ %" },
    { key: "FIGHT_PROP_CRITICAL", label: "Prob. CRIT" },
    { key: "FIGHT_PROP_CRITICAL_HURT", label: "Daño CRIT" },
    { key: "FIGHT_PROP_CHARGE_EFFICIENCY", label: "Recarga de Energía" },
    { key: "FIGHT_PROP_ELEMENT_MASTERY", label: "Maestría Elemental" },
    { key: "FIGHT_PROP_HP_PERCENT", label: "Vida %" },
    { key: "FIGHT_PROP_DEFENSE_PERCENT", label: "DEF %" },
    { key: "FIGHT_PROP_PHYSICAL_ADD_HURT", label: "Bono de Daño Físico" }
];

const weaponTypesList = [
    { key: "all", label: "Arma" },
    { key: "WEAPON_SWORD_ONE_HAND", label: "Espada ligera" },
    { key: "WEAPON_CLAYMORE", label: "Mandoble" },
    { key: "WEAPON_BOW", label: "Arco" },
    { key: "WEAPON_CATALYST", label: "Catalizador" },
    { key: "WEAPON_POLE", label: "Lanza" }
];

const WeaponsPage = () => {
    const [weapons, setWeapons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const [selectedRank, setSelectedRank] = useState(0);
    const [selectedSubStat, setSelectedSubStat] = useState("all");
    const [selectedType, setSelectedType] = useState("all");

    useEffect(() => {
        const fetchWeapons = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch("https://gi.yatta.moe/api/v2/es/weapon");
                if (!res.ok) throw new Error("Error al cargar las armas");
                const json = await res.json();
                const itemsObj = json.data?.items || {};
                const list = Object.values(itemsObj).sort((a, b) => {
                    if (b.rank !== a.rank) return b.rank - a.rank;
                    return Number(b.id) - Number(a.id);
                });
                setWeapons(list);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchWeapons();
    }, []);

    const resetFilters = () => {
        setSearch("");
        setSelectedRank(0);
        setSelectedSubStat("all");
        setSelectedType("all");
    };

    const filteredWeapons = weapons.filter((weapon) => {
        const matchesName = weapon.name?.toLowerCase().includes(search.toLowerCase());
        const matchesRank = !selectedRank || weapon.rank === selectedRank;
        const matchesType = selectedType === "all" || weapon.type === selectedType;
        const matchesSubStat =
            selectedSubStat === "all" || weapon.specialProp === selectedSubStat;

        return matchesName && matchesRank && matchesType && matchesSubStat;
    });

    const hasActiveFilters =
        Boolean(search) ||
        selectedRank !== 0 ||
        selectedSubStat !== "all" ||
        selectedType !== "all";

    return (
        <div className="max-w-[1200px] mx-auto pt-6 pb-16 px-4">
            <div className="text-xs sm:text-sm text-[#9ea8c2] mb-2 flex items-center gap-2">
                <Link to="/" className="hover:text-[#f3e5c0] transition-colors">
                    Inicio
                </Link>
                <span>/</span>
                <span className="text-[#ece5d8]">Arma</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-[#e5c17b] text-left tracking-wide">
                    Arma
                </h1>

                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar arma..."
                    className="w-full sm:w-72 px-4 py-2 rounded-full bg-[#171d2e] border border-[#d3bc8e]/30 text-sm text-white placeholder-[#9ea8c2] focus:outline-none focus:border-[#f3e5c0]"
                />
            </div>

            <div className="space-y-4 pb-6 mb-8 border-b border-[#d3bc8e]/20">
                <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                    <span className="w-28 text-xs sm:text-sm text-[#9ea8c2] font-medium">
                        Calidad
                    </span>
                    <div className="flex flex-wrap items-center gap-2.5">
                        {[5, 4, 3, 2, 1].map((stars) => {
                            const active = selectedRank === stars;
                            return (
                                <button
                                    key={stars}
                                    type="button"
                                    onClick={() => setSelectedRank(active ? 0 : stars)}
                                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm tracking-tight transition-all border ${
                                        active
                                            ? "bg-[#2e3852] border-[#f3e5c0] text-[#f5b942] shadow-md"
                                            : "bg-[#1d2438] border-transparent text-[#f5b942] hover:border-[#d3bc8e]/40"
                                    }`}
                                >
                                    {"★".repeat(stars)}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-6">
                    <span className="w-28 text-xs sm:text-sm text-[#9ea8c2] font-medium">
                        Otros filtros
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                        <select
                            value={selectedSubStat}
                            onChange={(e) => setSelectedSubStat(e.target.value)}
                            className="px-4 py-2 rounded-full bg-[#1d2438] border border-[#d3bc8e]/25 text-xs sm:text-sm text-[#ece5d8] focus:outline-none focus:border-[#f3e5c0]"
                        >
                            {subStatsList.map((stat) => (
                                <option key={stat.key} value={stat.key}>
                                    {stat.label}
                                </option>
                            ))}
                        </select>

                        <select
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.target.value)}
                            className="px-4 py-2 rounded-full bg-[#1d2438] border border-[#d3bc8e]/25 text-xs sm:text-sm text-[#ece5d8] focus:outline-none focus:border-[#f3e5c0]"
                        >
                            {weaponTypesList.map((wp) => (
                                <option key={wp.key} value={wp.key}>
                                    {wp.label}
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

            {loading && <p className="text-center text-[#d3bc8e] py-10">Cargando armas...</p>}
            {error && <div className="text-center text-red-400 py-10">{error}</div>}

            {!loading && !error && (
                <>
                    <p className="text-xs text-[#9ea8c2] mb-4">
                        Mostrando {filteredWeapons.length} armas
                    </p>

                    <main className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
                        {filteredWeapons.map((weapon) => (
                            <WeaponCard weapon={weapon} key={weapon.id} />
                        ))}
                    </main>
                </>
            )}
        </div>
    );
};

export default WeaponsPage;