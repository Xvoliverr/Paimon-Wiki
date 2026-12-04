import { useState, useEffect } from "react";
import { Link } from "react-router";

const HomePage = ({ characters = [] }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [counts, setCounts] = useState({
        avatar: characters.length || 0,
        weapon: 0,
        reliquary: 0,
        gcg: 0,
        monster: 0,
        material: 0,
        book: 0,
        furniture: 0,
        namecard: 0,
        food: 0,
        quest: 0,
        achievement: 0
    });

    const latestCharacters = [...characters]
        .filter((char) => char.rank === 5 && char.id !== 10000005 && char.id !== 10000007)
        .sort((a, b) => Number(b.id) - Number(a.id))
        .slice(0, 4);

    useEffect(() => {
        if (latestCharacters.length <= 1) return;
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % latestCharacters.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [latestCharacters.length]);

    useEffect(() => {
        const endpoints = [
            { key: "weapon", url: "https://gi.yatta.moe/api/v2/es/weapon" },
            { key: "reliquary", url: "https://gi.yatta.moe/api/v2/es/reliquary" },
            { key: "gcg", url: "https://gi.yatta.moe/api/v2/es/gcg" },
            { key: "monster", url: "https://gi.yatta.moe/api/v2/es/monster" },
            { key: "material", url: "https://gi.yatta.moe/api/v2/es/material" },
            { key: "book", url: "https://gi.yatta.moe/api/v2/es/book" },
            { key: "furniture", url: "https://gi.yatta.moe/api/v2/es/furniture" },
            { key: "namecard", url: "https://gi.yatta.moe/api/v2/es/namecard" },
            { key: "food", url: "https://gi.yatta.moe/api/v2/es/food" },
            { key: "quest", url: "https://gi.yatta.moe/api/v2/es/quest" },
            { key: "achievement", url: "https://gi.yatta.moe/api/v2/es/achievement" }
        ];

        const fetchArchiveCounts = async () => {
            const results = await Promise.allSettled(
                endpoints.map(async ({ key, url }) => {
                    const res = await fetch(url);
                    if (!res.ok) return { key, total: 0 };
                    const json = await res.json();
                    const items = json.data?.items || json.data || {};
                    const total = Array.isArray(items) ? items.length : Object.keys(items).length;
                    return { key, total };
                })
            );

            const updated = { avatar: characters.length || 0 };
            results.forEach((result) => {
                if (result.status === "fulfilled") {
                    updated[result.value.key] = result.value.total;
                }
            });
            setCounts((prev) => ({ ...prev, ...updated }));
        };

        fetchArchiveCounts();
    }, [characters.length]);

    const currentChar = latestCharacters[currentSlide];

    const getNamecardUrl = (icon) => {
        if (!icon) return "";
        const charKey = icon.replace("UI_AvatarIcon_", "");
        return `https://gi.yatta.moe/assets/UI/namecard/UI_NameCardPic_${charKey}_P.png`;
    };

    const getSplashUrl = (icon) => {
        if (!icon) return "";
        const gachaName = icon.replace("UI_AvatarIcon_", "UI_Gacha_AvatarImg_");
        return `https://gi.yatta.moe/assets/UI/${gachaName}.png`;
    };

    const nations = [
        {
            name: "Mondstadt",
            image: "https://gi.yatta.moe/assets/UI/namecard/UI_NameCardPic_Md_P.png",
            fallback: "from-teal-900 to-cyan-950",
            comingSoon: false
        },
        {
            name: "Liyue",
            image: "https://gi.yatta.moe/assets/UI/namecard/UI_NameCardPic_Ly_P.png",
            fallback: "from-amber-900 to-orange-950",
            comingSoon: false
        },
        {
            name: "Inazuma",
            image: "https://gi.yatta.moe/assets/UI/namecard/UI_NameCardPic_Dq1_P.png",
            fallback: "from-purple-900 to-indigo-950",
            comingSoon: false
        },
        {
            name: "Sumeru",
            image: "https://gi.yatta.moe/assets/UI/namecard/UI_NameCardPic_Xm1_P.png",
            fallback: "from-emerald-900 to-lime-950",
            comingSoon: false
        },
        {
            name: "Fontaine",
            image: "https://gi.yatta.moe/assets/UI/namecard/UI_NameCardPic_Fontaine1_P.png",
            fallback: "from-sky-900 to-blue-950",
            comingSoon: false
        },
        {
            name: "Natlan",
            image: "https://gi.yatta.moe/assets/UI/namecard/UI_NameCardPic_Natlan1_P.png",
            fallback: "from-red-900 to-rose-950",
            comingSoon: false
        },
        {
            name: "Nod-Krai",
            image: "https://gi.yatta.moe/assets/UI/namecard/UI_NameCardPic_NodKrai1_P.png",
            fallback: "from-indigo-900 to-slate-950",
            comingSoon: false
        },
        {
            name: "Snezhnaya",
            image: "https://gi.yatta.moe/assets/UI/namecard/UI_NameCardPic_Cs_P.png",
            fallback: "from-cyan-900 to-slate-950",
            comingSoon: false
        },
        {
            name: "Próximamente",
            image: "",
            fallback: "from-[#1d2438] to-[#131826]",
            comingSoon: true
        }
    ];

    const archives = [
        {
            title: "Galería de personajes",
            count: counts.avatar || characters.length,
            icon: "https://upload-static.hoyoverse.com/hoyowiki/2023/04/10/41f6019a07a443b1fc2a12e460dd7c67_460636776737834529.png",
            to: "/characters"
        },
        {
            title: "Arma",
            count: counts.weapon,
            icon: "https://upload-static.hoyoverse.com/hoyowiki/2023/04/10/11f6160660e597515d9fd7ab0727d1c6_1037856807915694151.png",
            to: "/weapons"
        },
        {
            title: "Artefactos",
            count: counts.reliquary,
            icon: "https://upload-static.hoyoverse.com/hoyowiki/2023/04/10/2cd33f6143ca09bb52d12c6038682b8e_6096544768647352808.png",
            to: "/"
        },
        {
            title: "Misiones de mundo",
            count: counts.quest,
            icon: "https://act-webstatic.hoyoverse.com/event-static-hoyowiki-admin/2024/10/16/03386dacb31726cbf471f6fb2a29e069_3023566189311961440.png",
            to: "/"
        },
        {
            title: "Invocación de los Sabios",
            count: counts.gcg,
            icon: "https://upload-static.hoyoverse.com/hoyowiki/2023/04/10/0432454734adf2c8dfd95f20cbba1f0a_8996915403359483012.png",
            to: "/"
        },
        {
            title: "Logros",
            count: counts.achievement,
            icon: "https://upload-static.hoyoverse.com/hoyowiki/2023/04/10/b5d6ea08c4bd2b0b593c12776ab7585d_4424970037636908683.png",
            to: "/"
        },
        {
            title: "Tarjetas",
            count: counts.namecard,
            icon: "https://act-webstatic.hoyoverse.com/event-static-hoyowiki-admin/2024/10/21/ffbe969e61e23d0eec9de4c1ee2ae0a2_1585514802316318355.png",
            to: "/"
        },
        {
            title: "Decoraciones",
            count: counts.furniture,
            icon: "https://act-webstatic.hoyoverse.com/event-static-hoyowiki-admin/2024/03/27/d76b5b08bd751e0a056f28fa1929aa04_2135313904341771348.png",
            to: "/"
        },
        {
            title: "Enemigos y monstruos",
            count: counts.monster,
            icon: "https://upload-static.hoyoverse.com/hoyowiki/2023/04/10/38d583eb3c72673ab7b7c157f188d4b2_4428449815494821512.png",
            to: "/"
        },
        {
            title: "Material de mejora",
            count: counts.material,
            icon: "https://upload-static.hoyoverse.com/hoyowiki/2023/04/10/008ba90eae542c96ba5f790c3a31faf2_2019029391656033223.png",
            to: "/"
        },
        {
            title: "Alimentos",
            count: counts.food,
            icon: "https://act-webstatic.hoyoverse.com/event-static-hoyowiki-admin/2024/03/27/6ab3c75bb4a3445a456781135a5866a1_6202526300598847706.png",
            to: "/"
        },
        {
            title: "Libros",
            count: counts.book,
            icon: "https://upload-static.hoyoverse.com/hoyowiki/2023/04/10/9717a3ad4009709eef33a4fdbba4d059_2781843018533415293.png",
            to: "/"
        }
    ];

    return (
        <div className="max-w-[1200px] mx-auto pt-16 sm:pt-20 pb-16 px-4">
            <section className="mb-12">
                <div className="mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-[#f3e5c0] text-left mb-2 tracking-wide">
                        ¡Bienvenido a Paimon-Wiki!
                    </h1>
                    <p className="text-sm text-[#FFFFFF] font-medium tracking-wider">
                        ✦ Ad astra abyssosque!
                    </p>
                </div>

                {currentChar && (
                    <div className="relative overflow-hidden rounded-2xl border border-[#d3bc8e]/35 bg-[#171d2e]/85 shadow-2xl h-[230px] sm:h-[270px]">
                        <Link to={`/character/${currentChar.id}`} className="block w-full h-full group">
                            <img
                                key={`bg-${currentChar.id}`}
                                src={getNamecardUrl(currentChar.icon)}
                                alt=""
                                onError={(e) => {
                                    e.currentTarget.style.display = "none";
                                }}
                                className="absolute inset-0 w-full h-full object-cover object-center opacity-50 transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-r from-[#11151e]/95 via-[#11151e]/65 to-[#11151e]/20" />

                            <div className="absolute right-0 top-0 bottom-0 w-full sm:w-[60%] pointer-events-none select-none overflow-hidden">
                                <img
                                    key={`splash-${currentChar.id}`}
                                    src={getSplashUrl(currentChar.icon)}
                                    alt={currentChar.name}
                                    onError={(e) => {
                                        e.currentTarget.src = `https://gi.yatta.moe/assets/UI/${currentChar.icon}.png`;
                                    }}
                                    className="w-full h-full object-cover object-center sm:object-right scale-110 transition-transform duration-700 group-hover:scale-115 opacity-45 sm:opacity-95"
                                />
                            </div>

                            <div className="relative z-10 h-full p-6 sm:p-10 flex flex-col justify-center max-w-lg">
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="inline-block px-3 py-1 rounded-full bg-[#d3bc8e]/20 border border-[#d3bc8e]/40 text-[#f3e5c0] text-xs font-semibold">
                                        {`Versión 7.2 • ${currentChar.element}`}
                                    </span>
                                    <span className="text-[#e5a93c] text-xs tracking-widest">
                                        {"★".repeat(currentChar.rank || 5)}
                                    </span>
                                </div>

                                <h2 className="text-2xl sm:text-4xl font-bold text-white mb-2 tracking-wide">
                                    {currentChar.name}
                                </h2>

                                <p className="text-xs sm:text-sm text-[#cbd5e1]">
                                    Explora estadísticas, talentos, constelaciones y materiales de ascensión
                                </p>
                            </div>
                        </Link>

                        {latestCharacters.length > 1 && (
                            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                                {latestCharacters.map((item, idx) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setCurrentSlide(idx)}
                                        aria-label={item.name}
                                        className={`h-2 rounded-full transition-all ${
                                            currentSlide === idx
                                                ? "w-6 bg-[#f3e5c0]"
                                                : "w-2 bg-[#d3bc8e]/40 hover:bg-[#d3bc8e]/70"
                                        }`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </section>

            <section className="mb-14">
                <div className="mb-5">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#f3e5c0] tracking-wide">
                        Naciones de Teyvat
                    </h2>
                </div>

                <div
                    className="grid gap-6"
                    style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
                >
                    {nations.map((nation) => (
                        <Link
                            key={nation.name}
                            to={nation.comingSoon ? "#" : "/characters"}
                            onClick={(e) => nation.comingSoon && e.preventDefault()}
                            style={{ aspectRatio: "21 / 10" }}
                            className={`group relative w-full rounded-2xl overflow-hidden border bg-gradient-to-b ${nation.fallback} shadow-xl transition-colors flex items-center justify-center ${
                                nation.comingSoon
                                    ? "border-[#d3bc8e]/15 opacity-75 cursor-not-allowed"
                                    : "border-[#d3bc8e]/30 hover:border-[#f3e5c0]/80"
                            }`}
                        >
                            {nation.image && (
                                <img
                                    src={nation.image}
                                    alt={nation.name}
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                                />
                            )}

                            <div className="absolute inset-0 bg-[#11151e]/35 group-hover:bg-[#11151e]/20 transition-colors duration-500" />

                            <div className="relative z-10 flex items-center justify-center">
                                <span
                                    className={`absolute w-14 h-14 sm:w-16 sm:h-16 rotate-45 border-2 backdrop-blur-[1px] transition-transform duration-500 ${
                                        nation.comingSoon
                                            ? "border-white/15 bg-white/5"
                                            : "border-white/35 bg-white/10 group-hover:scale-110"
                                    }`}
                                />
                                <h3
                                    className={`relative text-xl sm:text-2xl font-bold tracking-widest drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] ${
                                        nation.comingSoon ? "text-[#9ea8c2]" : "text-white"
                                    }`}
                                >
                                    {nation.name}
                                </h3>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <section>
                <div className="mb-5">
                    <h2 className="text-xl sm:text-2xl font-bold text-[#f3e5c0] tracking-wide">
                        Archivos de Teyvat
                    </h2>
                </div>

                <div className="rounded-2xl border border-[#d3bc8e]/20 bg-[#23293a]/85 p-6 sm:p-8 shadow-2xl">
                    <div
                        className="grid gap-y-8 gap-x-4"
                        style={{ gridTemplateColumns: "repeat(6, minmax(0, 1fr))" }}
                    >
                        {archives.map((item) => (
                            <Link
                                key={item.title}
                                to={item.to}
                                className="group flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
                            >
                                <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mb-3">
                                    <span className="absolute inset-0 rounded-full border border-[#d3bc8e]/25 bg-[#1a2030] group-hover:border-[#f3e5c0]/70 group-hover:shadow-[0_0_16px_rgba(243,229,192,0.2)] transition-all" />
                                    <span className="absolute inset-2 rounded-full border border-[#d3bc8e]/15" />
                                    <span className="absolute -top-1 w-1.5 h-1.5 rotate-45 bg-[#d3bc8e]/45 group-hover:bg-[#f3e5c0]" />
                                    <span className="absolute -bottom-1 w-1.5 h-1.5 rotate-45 bg-[#d3bc8e]/45 group-hover:bg-[#f3e5c0]" />
                                    <span className="absolute -left-1 w-1.5 h-1.5 rotate-45 bg-[#d3bc8e]/45 group-hover:bg-[#f3e5c0]" />
                                    <span className="absolute -right-1 w-1.5 h-1.5 rotate-45 bg-[#d3bc8e]/45 group-hover:bg-[#f3e5c0]" />

                                    <img
                                        src={item.icon}
                                        alt={item.title}
                                        className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 object-contain opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all"
                                    />
                                </div>

                                <span className="text-xs sm:text-sm font-bold text-[#e5c17b] group-hover:text-[#f3e5c0] transition-colors leading-snug">
                                    {item.title}
                                </span>

                                <span className="text-[11px] sm:text-xs text-[#9ea8c2] mt-1">
                                    {item.count > 0 ? `${item.count} Entradas` : "Cargando..."}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;