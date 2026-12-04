import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import "../css/restaurantDetails.css";

function RestaurantDetails() {
    const { id } = useParams();
    const { selectedRestaurant, favorites, setFavorites } = useAppContext();
    const { user } = useAuth();
    const [restaurant, setRestaurant] = useState(selectedRestaurant);

    useEffect(() => {
        if (selectedRestaurant) {
            setRestaurant(selectedRestaurant);
            return;
        }

        const savedRestaurant = JSON.parse(
            localStorage.getItem("selectedRestaurant") || "null"
        );

        if (savedRestaurant?.id === id) {
            setRestaurant(savedRestaurant);
        }
    }, [id, selectedRestaurant]);

    if (!restaurant) {
        return (
            <main className="restaurant-details-page">
                <h1>Restaurant not found</h1>
                <p>Select a restaurant from the results page to view its details.</p>
            </main>
        );
    }

    const isFavorite = favorites.some(
        (favorite) =>
            favorite.id === restaurant.id &&
        favorite.username === user?.username
    );

    const handleFavorite = () => {
        if (!user) {
            alert("Please log in to save restaurants to your favorites.");
            return;
        }

        if (isFavorite) {
            setFavorites(
                favorites.filter(
                    (favorite) =>
                        !(
                            favorite.id === restaurant.id &&
                            favorite.username === user.username
                        )
                )
            );
        } else {
            setFavorites([
                ...favorites,
                {
                    ...restaurant,
                    username: user.username
                }
            ]);
        }
    };

    return (
        <main className="restaurant-details-page">
            <h1>{restaurant.name}</h1>
            <p>{restaurant.address}</p>
            {restaurant.category && (
                <p><strong>Category:</strong> {restaurant.category}</p>
            )}
            <button className="favorite-action-button" onClick={handleFavorite}>
                {isFavorite ? "❤️ Remove from Favorites" : "🤍 Add to Favorites"}
            </button>
        </main>
    );
}

export default RestaurantDetails;






