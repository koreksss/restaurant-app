import { Link, NavLink } from "react-router";

export default function Header() {
    return (
        // Шапка с фиксированным позиционированием
        <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50 border-b border-blue-500/50">
            <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold tracking-wide flex items-center gap-2">
                    <span className="text-3xl"></span>
                    <span className="text-sky-400">Гёдзе</span>
                </Link>

                {/* Меню навигации */}
                <div className="flex gap-8 text-md font-medium">
                    <NavLink
                        to="/"
                        className={({ isActive }) => 
                            isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors"
                        }
                    >
                        Главная
                    </NavLink>
                    {/* Страница меню */}
                    <NavLink
                        to="/menu"
                        className={({ isActive }) => 
                            isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors"
                        }
                    >
                        Меню
                    </NavLink>
                    {/* Страница корзины */}
                    <NavLink
                        to="/cart"
                        className={({ isActive }) => 
                            isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors"
                        }
                    >
                        Корзина
                    </NavLink>
                    {/* Страница "О нас" */}
                    <NavLink
                        to="/about"
                        className={({ isActive }) => 
                            isActive ? "text-sky-400 border-b-2 border-sky-400" : "text-slate-300 hover:text-sky-400 transition-colors"
                        }
                    >
                        О нас
                    </NavLink>
                </div>
            </nav>
        </header>
    );
}