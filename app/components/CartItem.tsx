import type { CartItem as CartItemType } from "~/types";

// Интерфейс свойств компонента
interface CartItemProps {
    item: CartItemType;
    onUpdateQuantity: (id: number, quantity: number) => void;
}

export default function CartItem({ item, onUpdateQuantity }: CartItemProps) {
    // Деструктуризация: извлекаем блюдо и количество
    const { menuItem, quantity } = item;

    return (
         // Контейнер товара с тёмным фоном, скруглением и тенью
        <div className="bg-slate-800 rounded-xl p-4 flex items-center gap-4 shadow-sm border border-slate-700">
            {/* Изображение блюда */}
            <img
                src={menuItem.image}
                alt={menuItem.name}
                className="w-20 h-20 object-cover rounded-lg"
            />
             {/* Информационная часть: название и цена */}
            <div className="flex-grow">
                <h3 className="font-bold text-white">{menuItem.name}</h3>
                <p className="text-sky-400 font-medium">
                    {menuItem.price} ₽ × {quantity} = <span className="font-bold">{menuItem.price * quantity} ₽</span>
                </p>
            </div>
            {/* Блок управления количеством */}
            <div className="flex items-center gap-3">
                <button
                    onClick={() => onUpdateQuantity(menuItem.id, quantity - 1)}
                    className="w-8 h-8 bg-slate-700 rounded-full hover:bg-slate-600 transition-colors flex items-center justify-center text-white font-bold"
                >
                    −
                </button>
                {/* Текущее количество */}
                <span className="w-8 text-center font-bold text-white">{quantity}</span>
                {/* Кнопка увеличения количества */}
                <button
                    onClick={() => onUpdateQuantity(menuItem.id, quantity + 1)}
                    className="w-8 h-8 bg-slate-700 rounded-full hover:bg-slate-600 transition-colors flex items-center justify-center text-white font-bold"
                >
                    +
                </button>
            </div>
        </div>
    );
}