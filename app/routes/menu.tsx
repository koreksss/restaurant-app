import { useState, useEffect } from "react";
import MenuCard from "~/components/MenuCard";
import { useCart } from "~/hooks/useCart";
import type { MenuItem } from "~/types";
import apiClient from "~/services/apiClient";

export function meta() {
    return [{ title: "Меню | Гёдзе" }];
}

export default function MenuPage() {
    const categories = ["Все", "Закуски", "Основные блюда", "Десерты", "Напитки"];
    const [activeCategory, setActiveCategory] = useState("Все");
    const { totalCount, addItem } = useCart();

    const [menuData, setMenuData] = useState<MenuItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        apiClient.get<MenuItem[]>("/menu")
            .then((response) => {
                setMenuData(response.data);
            })
            .catch((err) => {
                setError(err?.response?.data?.message || err?.message || "Не удалось загрузить меню");
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, []);

    const filteredMenu = activeCategory === "Все"
        ? menuData
        : menuData.filter((item) => item.category === activeCategory);

    const addToCart = (item: MenuItem) => {
        addItem(item);
    };

    if (isLoading) {
        return (
            <div className="text-center py-20 text-xl font-medium text-slate-400">
                Загрузка меню...
            </div>
        );
    }

    if (error) {
        return (
            <div className="text-center py-20 text-xl font-medium text-red-400">
                Ошибка: {error}
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-slate-100">Меню</h1>
                <span className="bg-slate-700 text-slate-300 px-4 py-2 rounded-full">
                    {totalCount} блюд
                </span>
            </div>

            <div className="flex gap-3 mb-8 flex-wrap">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-5 py-2 rounded-full border transition-colors ${
                            activeCategory === cat
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600"
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredMenu.map((item) => (
                    <MenuCard key={item.id} item={item} onAddToCart={addToCart} />
                ))}
            </div>
        </div>
    );
}