import restaurantImage from "~/assets/restaurant.jpg";

export function meta() {
    return [{ title: "О нас | Гёдзе" }];
}

export default function AboutPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <section className="bg-slate-800 rounded-3xl p-8 shadow-sm border border-slate-700">
                <h1 className="text-3xl font-bold text-slate-100 mb-4">О нас</h1>
                <p className="text-lg text-slate-300 leading-relaxed">
                    Гёдзе — ресторан аутентичной азиатской кухни. Мы готовим блюда из свежих продуктов,
                    уделяем внимание качеству и создаём тёплую атмосферу для наших гостей.
                </p>
            </section>

            <section className="grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl bg-slate-800 p-8 shadow-sm border border-slate-700">
                    <h2 className="text-2xl font-semibold text-slate-100 mb-3">Наши преимущества</h2>
                    <ul className="space-y-3 text-slate-300">
                        <li>✓ Свежие ингредиенты и авторские рецепты</li>
                        <li>✓ Быстрое обслуживание и внимательный персонал</li>
                        <li>✓ Удобное расположение в центре города</li>
                        <li>✓ Уютный интерьер и вечерняя атмосфера</li>
                    </ul>
                </div>

                <div className="rounded-3xl bg-slate-800 p-8 shadow-sm border border-slate-700 flex items-center justify-center">
                    <img 
                        src={restaurantImage} 
                        alt="Ресторан Гёдзе" 
                        className="w-full h-auto rounded-2xl object-cover"
                    />
                </div>
            </section>
        </div>
    );
}