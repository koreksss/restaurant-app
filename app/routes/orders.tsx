import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "~/hooks/useAuth";
import apiClient from "~/services/apiClient";

// Интерфейс товара в заказе
interface OrderItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
}

// Интерфейс заказа
interface Order {
    id: string;
    status: string;
    total: number;
    created_at: string;
    items: OrderItem[];
}

export function meta() {
    return [{ title: "История заказов | Гёдзе" }];
}

export default function OrdersPage() {
    const { user, loading: authLoading } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Загрузка заказов при авторизации пользователя
    useEffect(() => {
        if (authLoading || !user) return;

        const fetchOrders = async () => {
            try {
                const response = await apiClient.get("/orders", {
                    params: { userId: user.uid }
                });
                setOrders(response.data);
            } catch (error) {
                console.error("Ошибка при загрузке заказов:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrders();
    }, [user, authLoading]);

    // Состояние загрузки
    if (authLoading || (isLoading && !user)) {
        return (
            <div className="text-center py-20 text-slate-400">
                Загрузка истории заказов...
            </div>
        );
    }

    // Если пользователь не авторизован
    if (!user) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-slate-300 mb-4">История заказов недоступна</h2>
                <p className="text-slate-400 mb-6">Чтобы просматривать свои заказы, необходимо войти в аккаунт.</p>
                <Link 
                    to="/auth" 
                    className="inline-block bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-xl transition-colors"
                >
                    Войти в профиль
                </Link>
            </div>
        );
    }

    // Если заказов нет
    if (orders.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-slate-300 mb-4">Вы ещё не делали заказов</h2>
                <Link 
                    to="/menu" 
                    className="text-sky-400 hover:underline text-lg"
                >
                    Перейти в меню и заказать
                </Link>
            </div>
        );
    }

    // Отображение списка заказов
    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-slate-100 mb-8 text-center">Мои заказы</h1>
            <div className="space-y-6">
                {orders.map((order) => (
                    <div key={order.id} className="bg-slate-800 border border-slate-700 rounded-xl shadow-sm overflow-hidden">
                        {/* Шапка заказа: ID, дата, статус */}
                        <div className="bg-slate-900 px-5 py-4 border-b border-slate-700 flex justify-between items-center flex-wrap gap-2">
                            <div>
                                <span className="text-xs font-mono text-slate-400 block mb-0.5">Заказ #{order.id.slice(-8)}</span>
                                <span className="text-xs font-medium text-slate-500">
                                    {order.created_at 
                                        ? new Date(order.created_at).toLocaleDateString("ru-RU", { 
                                            day: "numeric", 
                                            month: "long", 
                                            year: "numeric", 
                                            hour: "2-digit", 
                                            minute: "2-digit" 
                                        }) 
                                        : "Дата не указана"}
                                </span>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                order.status === "Новый" ? "bg-green-900/50 text-green-400" :
                                order.status === "Готовится" ? "bg-yellow-900/50 text-yellow-400" :
                                order.status === "В пути" ? "bg-blue-900/50 text-blue-400" :
                                "bg-slate-700 text-slate-300"
                            }`}>
                                {order.status}
                            </span>
                        </div>

                        {/* Список товаров в заказе */}
                        <div className="px-5 py-4 space-y-3">
                            {order.items.map((item, idx) => (
                                <div key={idx} className="flex justify-between items-center">
                                    <div>
                                        <span className="text-slate-300">{item.name}</span>
                                        <span className="text-slate-500 text-sm ml-2">× {item.quantity}</span>
                                    </div>
                                    <span className="text-slate-400">{item.price * item.quantity} ₽</span>
                                </div>
                            ))}
                        </div>

                        {/* Итоговая сумма */}
                        <div className="bg-slate-900 px-5 py-4 border-t border-slate-700 flex justify-between items-center">
                            <span className="font-medium text-slate-300">Итого:</span>
                            <span className="font-bold text-lg text-sky-400">{order.total} ₽</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}