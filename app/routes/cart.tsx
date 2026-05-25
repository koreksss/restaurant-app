import { Link } from "react-router";
import { useCart } from "~/hooks/useCart";

export function meta() {
    return [{ title: "Корзина | Гёдзе" }];
}

export default function CartPage() {
    const { items, totalAmount, updateQuantity } = useCart();

    if (items.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-slate-100 mb-4">Корзина пуста</h2>
                <Link to="/menu" className="text-sky-400 hover:underline text-lg">
                    Перейти в меню
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-slate-100 mb-8">Корзина</h1>
            {items.map((item) => (
                <div key={item.menuItem.id} className="bg-slate-800 rounded-xl p-4 mb-4 shadow-sm flex items-center gap-4 border border-slate-700">
                    <img src={item.menuItem.image} alt={item.menuItem.name} className="w-20 h-20 object-cover rounded-lg" />
                    <div className="flex-grow">
                        <h3 className="font-bold text-white">{item.menuItem.name}</h3>
                        <p className="text-sky-400">{item.menuItem.price} ₽</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                            className="w-8 h-8 bg-slate-700 rounded-full text-white hover:bg-slate-600"
                        >
                            -
                        </button>
                        <span className="w-8 text-center text-white">{item.quantity}</span>
                        <button
                            onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                            className="w-8 h-8 bg-slate-700 rounded-full text-white hover:bg-slate-600"
                        >
                            +
                        </button>
                    </div>
                </div>
            ))}
            <div className="bg-slate-800 rounded-xl p-6 mt-6 border border-slate-700">
                <div className="flex justify-between text-xl font-bold mb-4 text-white">
                    <span>Итого:</span>
                    <span className="text-sky-400">{totalAmount} ₽</span>
                </div>
                <Link
                    to="/checkout"
                    className="block text-center w-full bg-blue-600 text-white py-3 rounded-xl text-lg hover:bg-blue-700 transition-colors"
                >
                    Оформить заказ
                </Link>
            </div>
        </div>
    );
}