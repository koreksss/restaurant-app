import type { ButtonHTMLAttributes, ReactNode } from "react";

// Интерфейс свойств компонента
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;     // содержимое кнопки 
    variant?: "primary" | "secondary";   // вариант оформления
}

// Компонент кнопки
export default function Button({
    children,
    variant = "primary",
    className = "",
    ...props
}: ButtonProps) {
    // Базовые CSS-классы для всех кнопок
    const baseClass = "px-6 py-3 rounded-xl font-medium transition-all duration-200 disabled:opacity-50";
    // Стили для разных вариантов кнопок
    const variants = {
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md",
        secondary: "bg-slate-700 text-slate-200 hover:bg-slate-600",
    };

    return (
        <button
            className={`${baseClass} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}   
        </button>
    );
}