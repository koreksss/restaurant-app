import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useCart } from "~/hooks/useCart";
import { useAuth } from "~/hooks/useAuth";
import Modal from "~/components/ui/Modal";
import Button from "~/components/ui/Button";
import apiClient from "~/services/apiClient";

interface CheckoutFormData {
    name: string;
    phone: string;
    comment: string;
    paymentMethod: "card" | "cash";
}

export function meta() {
    return [{ title: "Оформление заказа | Гёдзе" }];
}

export default function CheckoutPage() {
    const { items, totalAmount, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const { register, 
        handleSubmit, 
        setValue, 
        watch, 
        formState: { errors } 
    } = useForm<CheckoutFormData>({
        defaultValues: {
            paymentMethod: "card",
            comment: ""
        }
    });

    const watchedName = watch("name");
    const watchedPhone = watch("phone");

    // Автозаполнение имени пользователя, если он авторизован
    useEffect(() => {
        if (user?.name) {
            setValue("name", user.name);
        }
    }, [user, setValue]);

    if (items.length === 0) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-slate-100 mb-4">
                    Нечего оформлять
                </h2>
                <Link to="/menu" className="text-sky-400 hover:underline text-lg">
                    Перейти в меню
                </Link>
            </div>
        );
    }

    const onSubmit = async (data: CheckoutFormData) => {
        setIsProcessing(true);

        const orderData = {
            customer: {
                name: data.name,
                phone: data.phone,
                comment: data.comment,
                paymentMethod: data.paymentMethod
            },
            items: items.map(item => ({
                id: item.menuItem.id,
                name: item.menuItem.name,
                price: item.menuItem.price,
                quantity: item.quantity
            })),
            total: totalAmount,
            userId: user ? user.uid : null
        };

        try {
            await apiClient.post("/orders", orderData);
            setIsModalOpen(true);
        } catch (error) {
            alert("Не удалось отправить заказ. Проверьте подключение к серверу.");
        } finally {
            setIsProcessing(false);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        clearCart();
        navigate("/");
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-4xl font-bold text-slate-100 mb-8 text-center">
                Оформление заказа
            </h1>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                    <label className="block text-slate-300 font-medium mb-2">
                        Ваше имя *
                    </label>
                    <input
                        type="text"
                        placeholder="Иван Иванов"
                        className="w-full border border-slate-600 bg-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...register("name", { required: "Укажите ваше имя" })}
                    />
                    {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
                </div>

                <div>
                    <label className="block text-slate-300 font-medium mb-2">
                        Телефон *
                    </label>
                    <input
                        type="tel"
                        placeholder="+7 (999) 123-45-67"
                        className="w-full border border-slate-600 bg-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...register("phone", { required: "Укажите номер телефона" })}
                    />
                    {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
                </div>

                <div>
                    <label className="block text-slate-300 font-medium mb-2">
                        Комментарий к заказу
                    </label>
                    <textarea
                        rows={3}
                        placeholder="Пожелания, аллергии..."
                        className="w-full border border-slate-600 bg-slate-800 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        {...register("comment")}
                    />
                </div>

                <div>
                    <label className="block text-slate-300 font-medium mb-2">
                        Способ оплаты
                    </label>
                    <div className="flex gap-6">
                        <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                            <input
                                type="radio"
                                value="card"
                                className="accent-blue-600"
                                {...register("paymentMethod")}
                            />
                            Картой онлайн
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                            <input
                                type="radio"
                                value="cash"
                                className="accent-blue-600"
                                {...register("paymentMethod")}
                            />
                            Наличными
                        </label>
                    </div>
                </div>

                <div className="bg-slate-800 rounded-2xl p-5 border border-slate-700">
                    <h3 className="font-bold text-white mb-3">Ваш заказ:</h3>
                    {items.map((item) => (
                        <div key={item.menuItem.id} className="flex justify-between text-slate-300 mb-2">
                            <span>{item.menuItem.name} × {item.quantity}</span>
                            <span className="text-sky-400">{item.menuItem.price * item.quantity} ₽</span>
                        </div>
                    ))}
                    <div className="border-t border-slate-700 mt-3 pt-3 flex justify-between font-bold text-lg text-white">
                        <span>Итого:</span>
                        <span className="text-sky-400">{totalAmount} ₽</span>
                    </div>
                </div>

                <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full py-4 text-lg"
                >
                    {isProcessing ? "Обработка платежа..." : "Оплатить заказ"}
                </Button>
            </form>

            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title="Заказ оформлен!"
            >
                <div className="text-center py-4">
                    <p className="text-lg text-slate-300 mb-2">
                        Спасибо, {watchedName}!
                    </p>
                    <p className="text-slate-400 mb-6">
                        Ваш заказ на сумму {totalAmount} ₽ принят.
                        Мы свяжемся с вами по телефону {watchedPhone}.
                    </p>
                    <Button onClick={handleCloseModal} className="w-full">
                        На главную
                    </Button>
                </div>
            </Modal>
        </div>
    );
}