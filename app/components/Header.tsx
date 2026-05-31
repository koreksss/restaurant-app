import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "~/hooks/useAuth";
import { LuUser, LuLogOut, LuLogIn, LuShoppingCart, LuHistory } from "react-icons/lu";

export default function Header() {
    const { user, loading, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = async () => {
        setIsMenuOpen(false);
        await logout();
        navigate("/");
    };

    return (
        <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50 border-b border-blue-500/50">
            <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
                {/* Логотип */}
                <Link to="/" className="text-2xl font-bold tracking-wide flex items-center gap-2">
                    <span className="text-3xl"></span>
                    <span className="text-sky-400">Гёдзе</span>
                </Link>

                {/* Меню навигации */}
                <div className="flex gap-8 text-md font-medium items-center">
                    <NavLink
                        to="/"
                        className={({ isActive }) => 
                            isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors"
                        }
                    >
                        Главная
                    </NavLink>
                    <NavLink
                        to="/menu"
                        className={({ isActive }) => 
                            isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors"
                        }
                    >
                        Меню
                    </NavLink>
                    <NavLink
                        to="/cart"
                        className={({ isActive }) => 
                            isActive ? "text-sky-400 border-b-2 border-sky-400 flex items-center gap-1" : "text-slate-300 hover:text-sky-400 transition-colors flex items-center gap-1"
                        }
                    >
                        <LuShoppingCart className="w-5 h-5" />
                        <span>Корзина</span>
                    </NavLink>
                    <NavLink
                        to="/about"
                        className={({ isActive }) => 
                            isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors"
                        }
                    >
                        О нас
                    </NavLink>

                    {/* Блок авторизации */}
                    {!loading && (
                        user ? (
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                                    className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 rounded-xl px-4 py-2 transition-colors"
                                >
                                    <LuUser className="w-5 h-5 text-sky-400" />
                                    <span className="text-sm font-medium max-w-[120px] truncate text-white">
                                        {user.name}
                                    </span>
                                </button>

                                {/* Выпадающее меню */}
                                {isMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-xl shadow-xl py-2 border border-slate-700 z-50">
                                        <Link
                                            to="/orders"
                                            onClick={() => setIsMenuOpen(false)}
                                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-sky-400 transition-colors"
                                        >
                                            <LuHistory className="w-4 h-4" />
                                            <span>История заказов</span>
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-red-400 transition-colors"
                                        >
                                            <LuLogOut className="w-4 h-4" />
                                            <span>Выйти</span>
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                to="/auth"
                                className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 rounded-xl px-4 py-2 transition-colors"
                            >
                                <LuLogIn className="w-4 h-4 text-sky-400" />
                                <span>Войти</span>
                            </Link>
                        )
                    )}
                </div>
            </nav>
        </header>
    );
}