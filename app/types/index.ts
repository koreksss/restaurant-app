// Интерфейс блюда меню
export interface MenuItem {
    id: number;
    name: string;
    description: string;
    price: number;
    category: "Закуски" | "Основные блюда" | "Десерты" | "Напитки";
    image: string;
}

// Интерфейс товара в корзине
export interface CartItem {
    menuItem: MenuItem;
    quantity: number;
}

// Интерфейс информации о ресторане
export interface RestaurantInfo {
    name: string;
    address: string;
    phone: string;
    workHours: string;
}

// Интерфейс данных оформленного заказа
export interface OrderData {
    items: CartItem[];
    total: number;
    customerName: string;
}
