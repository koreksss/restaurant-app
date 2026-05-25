import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { CartItem, MenuItem } from "~/types";

// Интерфейс значений, предоставляемых контекстом корзины
interface CartContextValue {
    items: CartItem[];
    totalAmount: number;
    totalCount: number;
    addItem: (item: MenuItem) => void;
    updateQuantity: (id: number, newQty: number) => void;
    removeItem: (id: number) => void;
    clearCart: () => void;
}

// Создание контекста
const CartContext = createContext<CartContextValue | null>(null);

// Провайдер корзины — оборачивает приложение и предоставляет данные
export function CartProvider({ children }: { children: ReactNode }) {
    // Состояние — массив товаров в корзине
    const [items, setItems] = useState<CartItem[]>([]);

    // Общая стоимость
    const totalAmount = useMemo(
        () => items.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0),
        [items]
    );

    // Общее количество товаров
    const totalCount = useMemo(
        () => items.reduce((sum, item) => sum + item.quantity, 0),
        [items]
    );

    // Добавление товара: если уже есть — увеличиваем количество, иначе — добавляем новый
    const addItem = (menuItem: MenuItem) => {
        setItems((prev) => {
            const existing = prev.find((item) => item.menuItem.id === menuItem.id);
            if (existing) {
                return prev.map((item) =>
                    item.menuItem.id === menuItem.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { menuItem, quantity: 1 }];
        });
    };

    // Изменение количества: если новое количество <= 0 — товар удаляется
    const updateQuantity = (id: number, newQty: number) => {
        setItems((prev) =>
            prev
                .map((item) =>
                    item.menuItem.id === id ? { ...item, quantity: newQty } : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Удаление товара по id
    const removeItem = (id: number) => {
        setItems((prev) => prev.filter((item) => item.menuItem.id !== id));
    };

    // Полная очистка корзины
    const clearCart = () => {
        setItems([]);
    };

    // Предоставление данных и функций через провайдер контекста
    return (
        <CartContext.Provider
            value={{ items, totalAmount, totalCount, addItem, updateQuantity, removeItem, clearCart }}
        >
            {children}
        </CartContext.Provider>
    );
}

// Кастомный хук для удобного доступа к корзине
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}