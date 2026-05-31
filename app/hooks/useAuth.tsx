import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase.config";
import type { UserProfile } from "~/types";

// Интерфейс значений, предоставляемых контекстом авторизации
interface AuthContextValue {
    user: UserProfile | null;   
    loading: boolean;           
    logout: () => Promise<void>; 
}

// Создание контекста 
const AuthContext = createContext<AuthContextValue | null>(null);

// Провайдер авторизации — оборачивает приложение и предоставляет данные о пользователе
export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    // Отслеживание изменения состояния авторизации в Firebase
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser) {         
                setUser({
                    uid: firebaseUser.uid,
                    email: firebaseUser.email,
                    name: firebaseUser.displayName || 
                          firebaseUser.email?.split("@")[0] || 
                          "Пользователь",
                });
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe(); 
    }, []);

    // Функция выхода из системы
    const logout = async () => {
        await signOut(auth);
    };

    return (
        <AuthContext.Provider value={{ user, loading, logout }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

// Кастомный хук для удобного доступа к контексту авторизации
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}