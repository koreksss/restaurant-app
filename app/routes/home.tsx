import { Link } from "react-router";
import { restaurantInfo } from "~/data/restaurant";

export function meta() {
    return [{ title: "Гёдзе" }];
}

export default function HomePage() {
    return (
        <div className="text-center space-y-8">
            <h1 className="text-5xl font-bold text-slate-100 mt-12">
                {restaurantInfo.name}
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                Аутентичная азиатская кухня в центре города
            </p>
            <Link
                to="/menu"
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-xl text-lg hover:bg-blue-700 transition-colors"
            >
                Смотреть меню
            </Link>
        </div>
    );
}