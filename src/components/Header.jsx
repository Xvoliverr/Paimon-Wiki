import { useState } from "react";
import { Link, useNavigate } from "react-router";
import paimonLogo from "/images/Paimonwiki.jpg";

const Header = ({ setFilter }) => {
    const [searchText, setSearchText] = useState("");
    const navigate = useNavigate();

    const handleGlobalSearch = (e) => {
        e.preventDefault();
        if (setFilter) {
            setFilter(searchText);
        }
        navigate("/characters");
    };

    return (
        <header className="sticky top-0 z-50 w-full bg-[#11151e] border-b border-[#262d3d] px-6 sm:px-10 h-20 flex items-center justify-between gap-4 shadow-lg">
            <div className="flex items-center flex-shrink-0">
                <Link to="/" className="flex items-center group">
                    <img
                        src={paimonLogo}
                        alt="Paimon Wiki"
                        className="h-14 sm:h-16 w-auto object-contain mix-blend-lighten transition-transform group-hover:scale-105"
                    />
                </Link>
            </div>

            <form
                onSubmit={handleGlobalSearch}
                className="flex-1 max-w-lg mx-4"
            >
                <div className="relative flex items-center">
                    <svg
                        className="w-4 h-4 text-[#717e99] absolute left-4 pointer-events-none"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z"
                        />
                    </svg>
                    <input
                        type="text"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        placeholder="Search..."
                        className="w-full h-10 pl-10 pr-4 rounded-full bg-[#191e2b] border border-[#2a3244] text-sm text-[#ece5d8] placeholder-[#717e99] focus:outline-none focus:border-[#d3bc8e]/60 transition-colors"
                    />
                </div>
            </form>

            <div className="flex items-center gap-4 sm:gap-5 flex-shrink-0">
                <nav className="hidden md:flex items-center gap-5 text-sm font-semibold text-[#cfd8e3]">
                    <Link to="/" className="hover:text-[#f3e5c0] transition-colors">
                        Inicio
                    </Link>
                    <Link to="/about" className="hover:text-[#f3e5c0] transition-colors">
                        Acerca de
                    </Link>
                </nav>

                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#2e3748] bg-[#191e2b] text-xs font-semibold text-[#cfd8e3]">
                    <span>🌐</span>
                    <span>ES</span>
                </div>

                <button
                    type="button"
                    aria-label="Notificaciones"
                    className="relative w-9 h-9 rounded-full bg-[#191e2b] border border-[#2e3748] hover:border-[#d3bc8e] text-[#cfd8e3] hover:text-[#f3e5c0] flex items-center justify-center transition-colors"
                >
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                        />
                    </svg>
                    <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#e5a93c]" />
                </button>

                <Link
                    to="/about"
                    aria-label="Perfil"
                    className="w-9 h-9 rounded-full bg-[#1f2636] border border-[#2e3748] hover:border-[#d3bc8e] text-[#717e99] hover:text-[#ece5d8] flex items-center justify-center transition-colors"
                >
                    <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                    </svg>
                </Link>
            </div>
        </header>
    );
};

export default Header;