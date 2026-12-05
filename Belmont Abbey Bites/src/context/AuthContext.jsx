
import {
    createContext,
    useContext,
    useState,
    useEffect
} from 'react';

const AuthContext = createContext(null);

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('currentUser');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const [authMessage, setAuthMessage] = useState('');

    // Restore the current user when the app loads
    useEffect(() => {
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
        } else {
            localStorage.removeItem('currentUser');
        }
    }, [user]);

    const isAuthenticated = user !== null;

    // Register a new user
    const register = (username, email, password) => {
        const users = JSON.parse(
            localStorage.getItem('registeredUsers') || '[]'
        );

        const existingUser = users.find(
            (existing) =>
                existing.username.toLowerCase() === username.toLowerCase() ||
                existing.email.toLowerCase() === email.toLowerCase()
        );

        if (existingUser) {
            return {
                success: false,
                message: 'Username or email is already registered.'
            };
        }

        const newUser = {
            username,
            email,
            password,
            role: 'regular'
        };

        users.push(newUser);

        localStorage.setItem('registeredUsers', JSON.stringify(users));

        return {
            success: true,
            message: 'Account created successfully!'
        };
    };

    // Log in an existing user
    const login = (username, password) => {
        const users = JSON.parse(
            localStorage.getItem('registeredUsers') || '[]'
        );

        const foundUser = users.find(
            (existing) =>
                existing.username.toLowerCase() === username.toLowerCase() &&
                existing.password === password
        );

        if (!foundUser) {
            return {
                success: false,
                message: 'Incorrect username or password.'
            };
        }

        const userData = {
            username: foundUser.username,
            email: foundUser.email,
            role: foundUser.role
        };

        setUser(userData);

        return {
            success: true,
            message: 'Welcome back!'
        };
    };

    // Log out the current user
    const logout = () => {
        setUser(null);
        setAuthMessage('');
    };

    const hasRole = (role) => {
        return user?.role === role;
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated,
                register,
                login,
                logout,
                hasRole,
                authMessage,
                setAuthMessage
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
