import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
    const [location, setLocation] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedRestaurant, setSelectedRestaurant] = useState(null);

    const [favorites, setFavorites] = useState(() => {
        try {
            const storedFavorites = localStorage.getItem('favorites');
            return storedFavorites ? JSON.parse(storedFavorites) : [];
        } catch (error) {
            console.error('Error parsing favorites from localStorage:', error);
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    return (
        <AppContext.Provider
            value={{
                location,
                setLocation,
                selectedCategory,
                setSelectedCategory,
                selectedRestaurant,
                setSelectedRestaurant,
                favorites,
                setFavorites
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useAppContext() {
    return useContext(AppContext);
}