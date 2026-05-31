import { useState } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../../firebase.config";

interface AuthFormData {
    name?: string;
    email: string;
    password: string;
    confirmPassword?: string;
}

export function meta() {
    return [{ title: "Авторизация | Гёдзе" }];
}

export default function AuthPage() {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [serverError, setServerError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const { register, handleSubmit, reset, formState: { errors } } = useForm<AuthFormData>();

    const onSubmit = async (data: AuthFormData) => {
        setServerError(null);
        setIsLoading(true);

        // Проверка совпадения паролей при регистрации
        if (!isLogin && data.password !== data.confirmPassword) {
            setServerError("Пароли не совпадают");
            setIsLoading(false);
            return;
        }

        try {
            if (isLogin) {
                // Вход существующего пользователя
                await signInWithEmailAndPassword(auth, data.email, data.password);
            } else {
                // Регистрация нового пользователя
                const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
                if (data.name) {
                    await updateProfile(userCredential.user, { displayName: data.name });
                }
            }
            navigate("/menu");
        } catch (err: any) {
            switch (err.code) {
                case "auth/email-already-in-use":
                    setServerError("Этот email уже зарегистрирован.");
                    break;
                case "auth/weak-password":
                    setServerError("Пароль слишком простой (минимум 6 символов).");
                    break;
                case "auth/invalid-credential":
                    setServerError("Неверная почта или пароль.");
                    break;
                default:
                    setServerError("Ошибка доступа. Попробуйте снова.");
                    break;
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleTabChange = (loginMode: boolean) => {
        setIsLogin(loginMode);
        setServerError(null);
        reset();
    };

    return (
        <div className="max-w-md mx-auto mt-16 bg-slate-800 rounded-2xl shadow-sm border border-slate-700 overflow-hidden">
            <div className="flex border-b border-slate-700 bg-slate-900">
                <button
                    type="button"
                    onClick={() => handleTabChange(true)}
                    className={`flex-1 py-4 text-center font-medium transition-colors ${
                        isLogin 
                            ? "bg-slate-800 text-sky-400 border-b-2 border-sky-400" 
                            : "text-slate-400 hover:text-slate-200"
                    }`}
                >
                    Вход
                </button>
                <button
                    type="button"
                    onClick={() => handleTabChange(false)}
                    className={`flex-1 py-4 text-center font-medium transition-colors ${
                        !isLogin 
                            ? "bg-slate-800 text-sky-400 border-b-2 border-sky-400" 
                            : "text-slate-400 hover:text-slate-200"
                    }`}
                >
                    Регистрация
                </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                <h2 className="text-xl font-bold text-slate-100 text-center mb-2">
                    {isLogin ? "Вход в аккаунт" : "Создание аккаунта"}
                </h2>

                {serverError && (
                    <div className="bg-red-900/50 text-red-400 p-3 rounded-xl text-sm border border-red-800 text-center">
                        {serverError}
                    </div>
                )}

                {!isLogin && (
                    <div>
                        <label className="block text-slate-300 text-xs font-medium mb-1">Имя</label>
                        <input
                            type="text"
                            placeholder="Ваше имя"
                            className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all"
                            {...register("name", { required: isLogin ? false : "Введите имя" })}
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                    </div>
                )}

                <div>
                    <label className="block text-slate-300 text-xs font-medium mb-1">Email</label>
                    <input
                        type="email"
                        placeholder="example@mail.ru"
                        className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all"
                        {...register("email", { required: "Введите email" })}
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                    <label className="block text-slate-300 text-xs font-medium mb-1">Пароль</label>
                    <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all"
                        {...register("password", { 
                            required: "Введите пароль",
                            minLength: { value: 6, message: "Минимальная длина пароля — 6 символов" }
                        })}
                    />
                    {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
                </div>

                {!isLogin && (
                    <div>
                        <label className="block text-slate-300 text-xs font-medium mb-1">Подтверждение пароля</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full bg-slate-700 border border-slate-600 rounded-xl px-4 py-2.5 text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all"
                            {...register("confirmPassword", { 
                                required: !isLogin ? "Подтвердите пароль" : false,
                                validate: (value) => !isLogin && value === document.querySelector<HTMLInputElement>("input[name='password']")?.value || "Пароли не совпадают"
                            })}
                        />
                        {errors.confirmPassword && <p className="text-red-400 text-xs mt-1">{errors.confirmPassword.message}</p>}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? "Загрузка..." : (isLogin ? "Войти" : "Зарегистрироваться")}
                </button>
            </form>
        </div>
    );
}