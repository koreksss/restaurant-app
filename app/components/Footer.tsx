import { restaurantInfo } from "~/data/restaurant";   // импорт данных о ресторане

export default function Footer() { 
    return (
        // Подвал с тёмным фоном, верхней границей и отступом сверху
        <footer className="bg-slate-950 text-slate-400 py-8 mt-16 border-t border-blue-900/50">
            <div className="max-w-6xl mx-auto px-4 text-center">
                 {/* Название ресторана (акцент голубым цветом) */}
                <p className="text-lg font-bold text-sky-400 mb-2">Гёдзе</p>
                {/* Контактная информация из файла данных */}
                <p className="text-sm">{restaurantInfo.address}</p>
                <p className="text-sm mt-1">{restaurantInfo.phone}</p>
                <p className="text-sm mt-1">{restaurantInfo.workHours}</p>
                {/* Копирайт */}
                <p className="text-xs text-slate-600 mt-4">© 2024 Гёдзе — аутентичная азиатская кухня</p>
            </div>
        </footer>
    );
}