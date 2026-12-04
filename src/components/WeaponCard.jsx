import { Link } from "react-router";

const rankStyles = {
    5: "from-[#9c6934] to-[#c98744] border-[#f3e5c0]/60",
    4: "from-[#5e4d82] to-[#876fb3] border-[#d8b4fe]/50",
    3: "from-[#3b608c] to-[#5285bd] border-[#93c5fd]/50",
    2: "from-[#3b6e58] to-[#519678] border-[#6ee7b7]/50",
    1: "from-[#525866] to-[#727a8c] border-[#cbd5e1]/40"
};

const WeaponCard = ({ weapon }) => {
    const rank = weapon.rank || 3;
    const iconUrl = `https://gi.yatta.moe/assets/UI/${weapon.icon}.png`;
    const bgClass = rankStyles[rank] || rankStyles[3];

    return (
        <Link
            to={`/weapon/${weapon.id}`}
            className="group relative flex flex-col items-center justify-between rounded-2xl bg-[#272f42]/90 border border-[#d3bc8e]/25 p-5 pt-6 pb-5 shadow-lg hover:border-[#f3e5c0]/70 hover:-translate-y-1 transition-all duration-300"
        >
            <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#d3bc8e]/15 group-hover:border-[#d3bc8e]/35 transition-colors" />

            <div className="relative mb-3">
                <div
                    className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border bg-gradient-to-b shadow-inner transition-transform duration-500 group-hover:scale-105 flex items-center justify-center p-2 ${bgClass}`}
                >
                    <img
                        src={iconUrl}
                        alt={weapon.name}
                        className="w-full h-full object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
                    />

                    <div className="absolute bottom-1 left-0 right-0 text-center text-[#f5b942] text-xs sm:text-sm tracking-tighter drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
                        {"★".repeat(rank)}
                    </div>
                </div>
            </div>

            <div className="w-full flex items-center justify-center gap-2 my-2 opacity-40">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d3bc8e]" />
                <span className="w-2 h-2 rotate-45 bg-[#d3bc8e]" />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d3bc8e]" />
            </div>

            <h3 className="relative z-10 text-sm sm:text-base font-semibold text-[#ece5d8] group-hover:text-[#f3e5c0] text-center tracking-wide line-clamp-1">
                {weapon.name}
            </h3>
        </Link>
    );
};

export default WeaponCard;