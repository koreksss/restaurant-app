import type { MenuItem } from "~/types";       // импорт типа MenuItem для типизации

// Интерфейс свойств компонента
interface Props {
    item: MenuItem;
    onAddToCart: (item: MenuItem) => void;
}

export default function MenuCard({ item, onAddToCart }: Props) {
    return (
        <div className="bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-700 hover:-translate-y-1">
            {/* Блок с изображением */}
            <div className="relative h-48 overflow-hidden">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                    {item.category}
                </span>
            </div>
            {/* Информационная часть карточки */}
            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-white">{item.name}</h3>
                    <span className="text-sky-400 font-bold text-lg">{item.price} ₽</span>
                </div>
                 {/* Описание блюда */}
                <p className="text-sm text-slate-400 mb-4 leading-relaxed">{item.description}</p>
                <button
                    onClick={() => onAddToCart(item)}
                    className="w-full bg-blue-600 text-white py-2.5 rounded-xl hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                    В корзину
                </button>
            </div>
        </div>
    );
}