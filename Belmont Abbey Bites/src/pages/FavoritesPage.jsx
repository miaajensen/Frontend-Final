import { useAppContext } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import "../css/favorites.css";

function FavoritesPage() {
    
    const { favorites, setFavorites } = useAppContext();
    const { user } = useAuth();

    if (!user) {
        return (
            <main className='favorites-page'>
                <h2 className='favorites-heading'>Saved Restaurants</h2>
                <div className='warning-banner'>
                    <p>Please log in to see your favorited restaurants</p>
                </div>
            </main>
        );
    }

    const userFavorites = favorites.filter(
        (restaurant) => restaurant.username === user.username
    );

    const removeFavorite = (id) => {
        setFavorites((currentFavorites) =>
            currentFavorites.filter(
                (restaurant) =>
                    !(
                        String(restaurant.id) === String(id) &&
                        restaurant.username === user.username
                    )
            )
        );
    };

    return (
        <main className='favorites-page'>
            <h2 className='favorites-heading'>Saved Restaurants</h2>

            {userFavorites.length === 0 ? (
                <div className='warning-banner'>
                    <p>You have no saved restaurants. Please add some to your favorites!</p>
                </div>
            ) : (
                <div className='restaurants-list'>
                    {userFavorites.map((restaurant) => (
                        <div className='favorite-restaurant-card' key={restaurant.id}>
                            <h3>{restaurant.name}</h3>
                            <p>{restaurant.address}</p>
                            
                            <button
                                className='remove-favorite-button'
                                onClick={() => removeFavorite(restaurant.id)}
                            >
                               ❤️ Remove from Favorites
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
    
};

export default FavoritesPage;