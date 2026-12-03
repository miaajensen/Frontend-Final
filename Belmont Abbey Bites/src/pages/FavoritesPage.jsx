import restaurantcard from "../components/RestaurantCard";
import { useAppContext } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import "../css/favorites.css";

function FavoritesPage() {
    
    const { savedRestaurants, setSavedRestaurants} = useAppContext();
    const { user } = useAuth();

    if (!user) {
        return (
            <div>
                <h2 className='favorites-heading'>Saved Restaurants</h2>
                <div className='warning-banner'>
                    <p>Please log in to see your favorited restaurants</p>
                </div>
            </div>
        );
    }

    const userSavedRestaurants = getUserSavedRestaurants(user.username);

    return (
        <div>
            {userSavedRestaurants.length === 0 ? (
                <div className='warning-banner'>
                    <p>You have no saved restaurants. Please add some to your favorites!</p>
                </div>
            ) : (
                <div className='restaurants-list'>
                    {userSavedRestaurants.map((restaurant) => (
                        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                    ))}
                </div>
            )}
        </div>
    );
    
};

export default FavoritesPage;