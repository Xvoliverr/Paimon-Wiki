import { Link } from "react-router";

const elementIcons = {
    Fire: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Fire.png",
    Water: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Water.png",
    Grass: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Grass.png",
    Electric: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Electric.png",
    Wind: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Wind.png",
    Ice: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Ice.png",
    Rock: "https://gi.yatta.moe/assets/UI/UI_Buff_Element_Rock.png"
};

const CharacterCard = ({ character }) => {
    const isFiveStar = character.rank === 5;
    const avatarUrl = `https://gi.yatta.moe/assets/UI/${character.icon}.png`;
    const elementIconUrl = elementIcons[character.element];

    return (
        <Link
            to={`/character/${character.id}`}
            className="group relative flex flex-col items-center justify-between rounded-2xl bg-[#272f42]/90 border border-[#d3bc8e]/25 p-5 pt-6 pb-5 shadow-lg hover:border-[#f3e5c0]/70 hover:-translate-y-1 transition-all duration-300"
        >
            <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#d3bc8e]/15 group-hover:border-[#d3bc8e]/35 transition-colors" />

            <div className="relative mb-4">
                <div
                    className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 shadow-inner transition-transform duration-500 group-hover:scale-105 ${
                        isFiveStar
                            ? "bg-gradient-to-b from-[#9c6934] to-[#c98744] border-[#f3e5c0]/60"
                            : "bg-gradient-to-b from-[#5e4d82] to-[#876fb3] border-[#d8b4fe]/50"
                    }`}
                >
                    <img
                        src={avatarUrl}
                        alt={character.name}
                        className="w-full h-full object-cover object-top"
                    />
                </div>

                {elementIconUrl && (
                    <div className="absolute -top-1 -left-1 w-8 h-8 rounded-full bg-[#171d2e] border border-[#d3bc8e]/40 flex items-center justify-center shadow-md">
                        <img
                            src={elementIconUrl}
                            alt={character.element}
                            className="w-5 h-5 object-contain"
                        />
                    </div>
                )}
            </div>

            <div className="w-full flex items-center justify-center gap-2 my-2 opacity-40">
                <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d3bc8e]" />
                <span className="w-2 h-2 rotate-45 bg-[#d3bc8e]" />
                <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d3bc8e]" />
            </div>

            <h3 className="relative z-10 text-sm sm:text-base font-semibold text-[#ece5d8] group-hover:text-[#f3e5c0] text-center tracking-wide line-clamp-1">
                {character.name}
            </h3>
        </Link>
    );
};

export default CharacterCard;