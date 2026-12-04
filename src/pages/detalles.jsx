import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";

const elementThemes = {
    Fire: {
        label: "Pyro",
        icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Fire.png",
        heroBg: "linear-gradient(115deg, #2b1218 0%, #5e2124 48%, #8c322b 100%)",
        glow: "radial-gradient(circle at 72% 45%, rgba(255, 115, 85, 0.35), transparent 60%)",
        panelBg: "#251419",
        panelBorder: "rgba(255, 130, 110, 0.25)"
    },
    Water: {
        label: "Hydro",
        icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Water.png",
        heroBg: "linear-gradient(115deg, #0f213b 0%, #173f6e 48%, #1d5c96 100%)",
        glow: "radial-gradient(circle at 72% 45%, rgba(56, 189, 248, 0.35), transparent 60%)",
        panelBg: "#12243d",
        panelBorder: "rgba(56, 189, 248, 0.25)"
    },
    Grass: {
        label: "Dendro",
        icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Grass.png",
        heroBg: "linear-gradient(115deg, #10261c 0%, #1c4d33 48%, #287046 100%)",
        glow: "radial-gradient(circle at 72% 45%, rgba(74, 222, 128, 0.32), transparent 60%)",
        panelBg: "#13291f",
        panelBorder: "rgba(74, 222, 128, 0.25)"
    },
    Electric: {
        label: "Electro",
        icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Electric.png",
        heroBg: "linear-gradient(115deg, #1e1636 0%, #372563 48%, #52368f 100%)",
        glow: "radial-gradient(circle at 72% 45%, rgba(168, 85, 247, 0.4), transparent 60%)",
        panelBg: "#231942",
        panelBorder: "rgba(192, 132, 252, 0.28)"
    },
    Wind: {
        label: "Anemo",
        icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Wind.png",
        heroBg: "linear-gradient(115deg, #0d2629 0%, #14494c 48%, #1b6b6c 100%)",
        glow: "radial-gradient(circle at 72% 45%, rgba(45, 212, 191, 0.35), transparent 60%)",
        panelBg: "#112b2e",
        panelBorder: "rgba(45, 212, 191, 0.25)"
    },
    Ice: {
        label: "Cryo",
        icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Ice.png",
        heroBg: "linear-gradient(115deg, #112336 0%, #1c4463 48%, #28658f 100%)",
        glow: "radial-gradient(circle at 72% 45%, rgba(125, 211, 252, 0.35), transparent 60%)",
        panelBg: "#14273b",
        panelBorder: "rgba(125, 211, 252, 0.25)"
    },
    Rock: {
        label: "Geo",
        icon: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Rock.png",
        heroBg: "linear-gradient(115deg, #291f12 0%, #543e1b 48%, #7d5b24 100%)",
        glow: "radial-gradient(circle at 72% 45%, rgba(251, 191, 36, 0.35), transparent 60%)",
        panelBg: "#292013",
        panelBorder: "rgba(251, 191, 36, 0.25)"
    }
};

const weaponLabels = {
    WEAPON_SWORD_ONE_HAND: "Espada ligera",
    WEAPON_CLAYMORE: "Mandoble",
    WEAPON_BOW: "Arco",
    WEAPON_CATALYST: "Catalizador",
    WEAPON_POLE: "Lanza"
};

const propLabels = {
    FIGHT_PROP_HP_PERCENT: "Vida %",
    FIGHT_PROP_ATTACK_PERCENT: "ATQ %",
    FIGHT_PROP_DEFENSE_PERCENT: "DEF %",
    FIGHT_PROP_ELEMENT_MASTERY: "Maestría Elemental",
    FIGHT_PROP_CHARGE_EFFICIENCY: "Recarga de Energía",
    FIGHT_PROP_CRITICAL: "Prob. CRIT",
    FIGHT_PROP_CRITICAL_HURT: "Daño CRIT",
    FIGHT_PROP_HEAL_ADD: "Bono de Curación",
    FIGHT_PROP_FIRE_ADD_HURT: "Bono de Daño Pyro",
    FIGHT_PROP_WATER_ADD_HURT: "Bono de Daño Hydro",
    FIGHT_PROP_GRASS_ADD_HURT: "Bono de Daño Dendro",
    FIGHT_PROP_ELEC_ADD_HURT: "Bono de Daño Electro",
    FIGHT_PROP_WIND_ADD_HURT: "Bono de Daño Anemo",
    FIGHT_PROP_ICE_ADD_HURT: "Bono de Daño Cryo",
    FIGHT_PROP_ROCK_ADD_HURT: "Bono de Daño Geo",
    FIGHT_PROP_PHYSICAL_ADD_HURT: "Bono de Daño Físico"
};

const ascensionSteps = [
    { label: "Niv. 1", level: 1, promoteIndex: 0 },
    { label: "Niv. 20", level: 20, promoteIndex: 1 },
    { label: "Niv. 40", level: 40, promoteIndex: 2 },
    { label: "Niv. 50", level: 50, promoteIndex: 3 },
    { label: "Niv. 60", level: 60, promoteIndex: 4 },
    { label: "Niv. 70", level: 70, promoteIndex: 5 },
    { label: "Niv. 80", level: 80, promoteIndex: 6 },
    { label: "Niv. 90", level: 90, promoteIndex: 6 }
];

const CharacterDetailsPage = () => {
    const { id } = useParams();
    const [character, setCharacter] = useState(null);
    const [curves, setCurves] = useState(null);
    const [itemsMap, setItemsMap] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedStep, setSelectedStep] = useState(1);

    useEffect(() => {
        const fetchCharacterDetails = async () => {
            setLoading(true);
            setError(null);
            try {
                const [charRes, curveRes, matRes] = await Promise.all([
                    fetch(`https://gi.yatta.moe/api/v2/es/avatar/${id}`),
                    fetch("https://gi.yatta.moe/api/v2/static/avatarCurve"),
                    fetch("https://gi.yatta.moe/api/v2/es/material")
                ]);

                if (!charRes.ok) throw new Error("No se pudo cargar el personaje");

                const charJson = await charRes.json();
                setCharacter(charJson.data);

                if (curveRes.ok) {
                    const curveJson = await curveRes.json();
                    setCurves(curveJson.data || {});
                }

                if (matRes.ok) {
                    const matJson = await matRes.json();
                    setItemsMap(matJson.data?.items || {});
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchCharacterDetails();
    }, [id]);

    if (loading) {
        return (
            <div className="max-w-[1200px] mx-auto py-20 px-4 text-center text-[#f3e5c0]">
                Cargando detalles del personaje...
            </div>
        );
    }

    if (error || !character) {
        return (
            <div className="max-w-[1200px] mx-auto py-20 px-4 text-center text-red-400">
                {error || "Personaje no encontrado"}
            </div>
        );
    }

    const theme = elementThemes[character.element] || elementThemes.Wind;
    const avatarUrl = `https://gi.yatta.moe/assets/UI/${character.icon}.png`;
    const gachaName = character.icon?.replace("UI_AvatarIcon_", "UI_Gacha_AvatarImg_");
    const splashUrl = `https://gi.yatta.moe/assets/UI/${gachaName}.png`;

    const promoteList = character.upgrade?.promote || [];
    const propList = character.upgrade?.prop || [];

    const specialPropKey = Object.keys(
        promoteList[promoteList.length - 1]?.addProps || {}
    ).find(
        (key) =>
            key !== "FIGHT_PROP_BASE_HP" &&
            key !== "FIGHT_PROP_BASE_ATTACK" &&
            key !== "FIGHT_PROP_BASE_DEFENSE"
    );

    const specialPropName = specialPropKey ? propLabels[specialPropKey] || "Bono" : "Bono";

    const computeStat = (propType, level, promoteIdx) => {
        const baseProp = propList.find((p) => p.propType === propType);
        const initValue = baseProp?.initValue || 0;
        const curveType = baseProp?.type;
        const multiplier = curves?.[level]?.curveInfos?.[curveType] || 1;
        const promoteBonus = promoteList[promoteIdx]?.addProps?.[propType] || 0;
        return Math.round(initValue * multiplier + promoteBonus);
    };

    const computeSpecialStat = (promoteIdx) => {
        if (!specialPropKey) return "0";
        const val = promoteList[promoteIdx]?.addProps?.[specialPropKey] || 0;
        if (specialPropKey === "FIGHT_PROP_ELEMENT_MASTERY") {
            return Math.round(val).toString();
        }
        return `${(val * 100).toFixed(1)}%`;
    };

    const currentStepObj = ascensionSteps[selectedStep] || ascensionSteps[1];
    const beforePromoteIdx = Math.max(0, currentStepObj.promoteIndex - 1);
    const afterPromoteIdx = currentStepObj.promoteIndex;

    const currentPromoteData = promoteList[afterPromoteIdx] || {};
    const costItems = Object.entries(currentPromoteData.costItems || {});
    const coinCost = currentPromoteData.coinCost || 0;

    const birthday =
        Array.isArray(character.birthday) && character.birthday.length === 2
            ? `${character.birthday[0]}/${character.birthday[1]}`
            : "Desconocido";

    return (
        <div className="min-h-screen pb-20 bg-[#11151e]">
            <div
                style={{
                    background: theme.heroBg,
                    position: "relative",
                    overflow: "hidden",
                    minHeight: "480px"
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: theme.glow,
                        pointerEvents: "none"
                    }}
                />

                <div
                    style={{
                        position: "absolute",
                        right: "-4%",
                        top: "-8%",
                        bottom: "-12%",
                        width: "68%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        pointerEvents: "none",
                        userSelect: "none",
                        zIndex: 1
                    }}
                >
                    <img
                        src={splashUrl}
                        alt={character.name}
                        onError={(e) => {
                            e.currentTarget.src = avatarUrl;
                        }}
                        style={{
                            width: "100%",
                            height: "650px",
                            objectFit: "contain",
                            objectPosition: "center",
                            transform: "scale(1.22)",
                            filter: "drop-shadow(0 16px 36px rgba(0, 0, 0, 0.7))"
                        }}
                    />
                </div>

                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background: "linear-gradient(90deg, rgba(17, 21, 30, 0.55) 0%, rgba(17, 21, 30, 0.15) 48%, transparent 75%)",
                        pointerEvents: "none",
                        zIndex: 2
                    }}
                />

                <div className="max-w-[1200px] mx-auto px-4 pt-6 pb-20 relative" style={{ zIndex: 10 }}>
                    <div className="text-xs sm:text-sm text-[#cbd5e1]/80 mb-8 flex items-center gap-2">
                        <Link to="/" className="hover:text-[#f3e5c0] transition-colors">
                            Inicio
                        </Link>
                        <span>/</span>
                        <Link to="/characters" className="hover:text-[#f3e5c0] transition-colors">
                            Galería de personajes
                        </Link>
                        <span>/</span>
                        <span className="text-white">{character.name}</span>
                    </div>

                    <div style={{ maxWidth: "520px" }}>
                        <div className="flex items-center gap-4 mb-5">
                            <div
                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 shadow-xl"
                                style={{
                                    border: "2px solid rgba(243, 229, 192, 0.65)",
                                    background: character.rank === 5
                                        ? "linear-gradient(180deg, #9c6934 0%, #c98744 100%)"
                                        : "linear-gradient(180deg, #5e4d82 0%, #876fb3 100%)"
                                }}
                            >
                                <img
                                    src={avatarUrl}
                                    alt={character.name}
                                    className="w-full h-full object-cover object-top"
                                />
                            </div>

                            <div>
                                <div className="flex items-center gap-3">
                                    <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-wide drop-shadow">
                                        {character.name}
                                    </h1>
                                    {theme.icon && (
                                        <img
                                            src={theme.icon}
                                            alt={theme.label}
                                            className="w-7 h-7 sm:w-8 sm:h-8 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.45)]"
                                        />
                                    )}
                                </div>
                                <div className="text-[#f5b942] text-base sm:text-lg tracking-widest mt-1">
                                    {"★".repeat(character.rank || 5)}
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 mb-5">
                            <span className="px-3 py-1 rounded-md bg-black/40 border border-white/15 text-xs text-[#ece5d8] backdrop-blur-sm">
                                {theme.label}
                            </span>
                            {character.fetter?.native && (
                                <span className="px-3 py-1 rounded-md bg-black/40 border border-white/15 text-xs text-[#ece5d8] backdrop-blur-sm">
                                    {character.fetter.native}
                                </span>
                            )}
                            <span className="px-3 py-1 rounded-md bg-black/40 border border-white/15 text-xs text-[#ece5d8] backdrop-blur-sm">
                                {character.rank}★
                            </span>
                            {specialPropKey && (
                                <span className="px-3 py-1 rounded-md bg-black/40 border border-white/15 text-xs text-[#ece5d8] backdrop-blur-sm">
                                    {specialPropName}
                                </span>
                            )}
                            {character.weaponType && (
                                <span className="px-3 py-1 rounded-md bg-black/40 border border-white/15 text-xs text-[#ece5d8] backdrop-blur-sm">
                                    {weaponLabels[character.weaponType] || character.weaponType}
                                </span>
                            )}
                        </div>

                        <p className="text-sm text-[#e2e8f0] leading-relaxed drop-shadow">
                            {character.fetter?.detail}
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-[1200px] mx-auto px-4 -mt-12 relative z-20 space-y-8">
                <section
                    style={{
                        backgroundColor: theme.panelBg,
                        borderColor: theme.panelBorder
                    }}
                    className="rounded-2xl border p-6 sm:p-8 shadow-2xl"
                >
                    <h2 className="text-xl font-bold text-[#f3e5c0] pb-4 mb-5 border-b border-white/10">
                        Atributos
                    </h2>

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                            gap: "16px 48px"
                        }}
                        className="text-sm"
                    >
                        <div className="flex items-center gap-8 py-2 border-b border-white/10">
                            <span className="w-32 text-[#a5b0cc]">Nombre</span>
                            <span className="text-white font-medium">{character.name}</span>
                        </div>

                        <div className="flex items-center gap-8 py-2 border-b border-white/10">
                            <span className="w-32 text-[#a5b0cc]">Cumpleaños</span>
                            <span className="text-white font-medium">{birthday}</span>
                        </div>

                        <div className="flex items-center gap-8 py-2 border-b border-white/10">
                            <span className="w-32 text-[#a5b0cc]">Constelación</span>
                            <span className="text-white font-medium">
                                {character.fetter?.constellation || "—"}
                            </span>
                        </div>

                        <div className="flex items-center gap-8 py-2 border-b border-white/10">
                            <span className="w-32 text-[#a5b0cc]">Título</span>
                            <span className="text-white font-medium">
                                {character.fetter?.title || "—"}
                            </span>
                        </div>
                    </div>
                </section>

                <section
                    style={{
                        backgroundColor: theme.panelBg,
                        borderColor: theme.panelBorder
                    }}
                    className="rounded-2xl border p-6 sm:p-8 shadow-xl"
                >
                    <h2 className="text-xl font-bold text-[#f3e5c0] pb-4 mb-5 border-b border-white/10">
                        Ascender
                    </h2>

                    <div className="flex flex-wrap items-center gap-2.5 mb-6">
                        {ascensionSteps.map((step, idx) => {
                            const active = selectedStep === idx;
                            return (
                                <button
                                    key={step.label}
                                    type="button"
                                    onClick={() => setSelectedStep(idx)}
                                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                                        active
                                            ? "bg-black/45 border-[#f3e5c0] text-[#f3e5c0] shadow"
                                            : "bg-black/20 border-transparent text-[#a5b0cc] hover:text-white"
                                    }`}
                                >
                                    ✦ {step.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-white/10">
                        <table className="w-full text-left text-sm border-collapse">
                            <thead>
                                <tr className="border-b border-white/10 bg-black/25 text-[#a5b0cc]">
                                    <th className="py-3.5 px-5 font-medium">Atributo</th>
                                    <th className="py-3.5 px-5 font-medium">Antes de ascender</th>
                                    <th className="py-3.5 px-5 font-medium">Después de ascender</th>
                                    <th className="py-3.5 px-5 font-medium">Material de ascensión</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/10">
                                <tr>
                                    <td className="py-3.5 px-5 text-[#a5b0cc]">Vida Base</td>
                                    <td className="py-3.5 px-5 text-white">
                                        {computeStat("FIGHT_PROP_BASE_HP", currentStepObj.level, beforePromoteIdx)}
                                    </td>
                                    <td className="py-3.5 px-5 text-white">
                                        {computeStat("FIGHT_PROP_BASE_HP", currentStepObj.level, afterPromoteIdx)}
                                    </td>
                                    <td rowSpan={4} className="py-4 px-5 align-middle border-l border-white/10">
                                        {costItems.length > 0 || coinCost > 0 ? (
                                            <div className="flex flex-wrap items-center gap-3">
                                                {costItems.map(([itemId, count]) => {
                                                    const mat = itemsMap[itemId];
                                                    const matIcon = mat?.icon
                                                        ? `https://gi.yatta.moe/assets/UI/${mat.icon}.png`
                                                        : "";
                                                    return (
                                                        <div
                                                            key={itemId}
                                                            title={mat?.name || itemId}
                                                            className="w-16 rounded-lg overflow-hidden bg-[#1b2234] border border-white/15 text-center"
                                                        >
                                                            <div className="relative h-14 flex items-center justify-center bg-gradient-to-b from-white/5 to-transparent p-1.5">
                                                                {matIcon && (
                                                                    <img
                                                                        src={matIcon}
                                                                        alt={mat?.name || ""}
                                                                        className="w-10 h-10 object-contain"
                                                                    />
                                                                )}
                                                                <span className="absolute top-0.5 right-1 text-[10px] font-bold text-white bg-black/60 px-1 rounded">
                                                                    {count}
                                                                </span>
                                                            </div>
                                                            <div className="px-1 py-1 text-[10px] text-[#cbd5e1] truncate bg-black/35">
                                                                {mat?.name || "Material"}
                                                            </div>
                                                        </div>
                                                    );
                                                })}

                                                {coinCost > 0 && (
                                                    <div className="w-16 rounded-lg overflow-hidden bg-[#1b2234] border border-white/15 text-center">
                                                        <div className="relative h-14 flex items-center justify-center bg-gradient-to-b from-amber-500/20 to-transparent p-1.5">
                                                            <img
                                                                src="https://gi.yatta.moe/assets/UI/UI_ItemIcon_202.png"
                                                                alt="Mora"
                                                                className="w-10 h-10 object-contain"
                                                            />
                                                            <span className="absolute top-0.5 right-1 text-[10px] font-bold text-white bg-black/60 px-1 rounded">
                                                                {coinCost.toLocaleString()}
                                                            </span>
                                                        </div>
                                                        <div className="px-1 py-1 text-[10px] text-[#cbd5e1] truncate bg-black/35">
                                                            Mora
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        ) : (
                                            <span className="text-xs text-[#a5b0cc]">
                                                Sin materiales requeridos en este nivel
                                            </span>
                                        )}
                                    </td>
                                </tr>

                                <tr>
                                    <td className="py-3.5 px-5 text-[#a5b0cc]">ATQ Básico</td>
                                    <td className="py-3.5 px-5 text-white">
                                        {computeStat("FIGHT_PROP_BASE_ATTACK", currentStepObj.level, beforePromoteIdx)}
                                    </td>
                                    <td className="py-3.5 px-5 text-white">
                                        {computeStat("FIGHT_PROP_BASE_ATTACK", currentStepObj.level, afterPromoteIdx)}
                                    </td>
                                </tr>

                                <tr>
                                    <td className="py-3.5 px-5 text-[#a5b0cc]">DEF Base</td>
                                    <td className="py-3.5 px-5 text-white">
                                        {computeStat("FIGHT_PROP_BASE_DEFENSE", currentStepObj.level, beforePromoteIdx)}
                                    </td>
                                    <td className="py-3.5 px-5 text-white">
                                        {computeStat("FIGHT_PROP_BASE_DEFENSE", currentStepObj.level, afterPromoteIdx)}
                                    </td>
                                </tr>

                                <tr>
                                    <td className="py-3.5 px-5 text-[#a5b0cc]">{specialPropName}</td>
                                    <td className="py-3.5 px-5 text-white">
                                        {computeSpecialStat(beforePromoteIdx)}
                                    </td>
                                    <td className="py-3.5 px-5 text-white">
                                        {computeSpecialStat(afterPromoteIdx)}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default CharacterDetailsPage;