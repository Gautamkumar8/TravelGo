const locationPhotos = {
    "Manali": "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=700&q=80",
    "Goa": "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=700&q=80",
    "Kashmir": "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=700&q=80",
    "Jaipur": "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=700&q=80",
    "Kerala": "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=700&q=80",
    "Agra": "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=700&q=80",
    "Shimla": "https://images.unsplash.com/photo-1597074866923-dc0589150358?auto=format&fit=crop&w=700&q=80",
    "Udaipur": "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=700&q=80",
    "Rishikesh": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/59509096.jpg?k=fd3156583db415197e4d6d28b119fd2abedeed64f045f353f381872a6e8d47d0&o=",
    "Varanasi": "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=700&q=80",
    "Ladakh": "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=700&q=80",
    "Darjeeling": "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=700&q=80",
    "Munnar": "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=700&q=80",
    "Ooty": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqjUYIhbtEHUQThyFuCDHNPfs1QE5NPgfEG58pHfBZ79LpBI_CypR0g9E&s=10",
    "Coorg": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/888106977.jpg?k=6c877685d48de4c95db3c5d8309c90502598eed3fa41718c344b5bfcd079764f&o=",
    "Mysore": "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=700&q=80",
    "Ranthambore": "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=700&q=80",
    "Jaisalmer": "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=700&q=80",
    "Amritsar": "https://images.unsplash.com/photo-1514222134-b57cbb8ce073?auto=format&fit=crop&w=700&q=80",
    "Andaman": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&q=80",
    "Nainital": "https://images.unsplash.com/photo-1610878180933-123728745d22?auto=format&fit=crop&w=700&q=80",
    "Mussoorie": "https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=700&q=80",
    "McLeod Ganj": "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=700&q=80",
    "Kodaikanal": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXAz4WrbkmB5pYGH0gDAUl9FurqZujimhHKGp35B2_gL970Kv9wZ6eBBU&s=10",
    "Hampi": "https://cf.bstatic.com/xdata/images/hotel/max1024x768/603804542.jpg?k=8038e03327f689757e7acb23e6e6ecccdc8b5673710e14624d871a22649989eb&o="
};

const hotelStyles = [
    { prefix: "Mountain View", photo: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=700&q=80", price: "₹2,400", facilities: "Mountain View, Wi-Fi, Restaurant" },
    { prefix: "Royal Heritage", photo: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=700&q=80", price: "₹3,800", facilities: "Courtyard, Spa, Wi-Fi, Dining" },
    { prefix: "Sunset Resort", photo: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=700&q=80", price: "₹3,200", facilities: "Pool, Lounge, Wi-Fi, Breakfast" },
    { prefix: "Valley Retreat", photo: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=700&q=80", price: "₹2,900", facilities: "Garden, Wi-Fi, Room Service" },
    { prefix: "Lakefront Palace", photo: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=700&q=80", price: "₹4,200", facilities: "Lake View, Pool, Restaurant, Wi-Fi" },
    { prefix: "Green Canopy Inn", photo: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=700&q=80", price: "₹2,100", facilities: "Nature View, Wi-Fi, Parking" }
];

const locationsList = Object.keys(locationPhotos);

const hotelsData = Array.from({ length: 50 }, (_, index) => {
    const loc = locationsList[index % locationsList.length];
    const style = hotelStyles[index % hotelStyles.length];
    const stars = index % 4 === 0 ? "⭐⭐⭐⭐" : "⭐⭐⭐⭐⭐";

    return {
        name: `${style.prefix} ${loc} #${index + 1}`,
        location: loc,
        facilities: style.facilities,
        rating: stars,
        price: `${style.price} / Night`,
        image: locationPhotos[loc]
    };
});

const vegetarianFoods = [
    { name: "Paneer Butter Masala", desc: "Rich tomato-cashew gravy with soft paneer cubes.", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80" },
    { name: "Masala Dosa", desc: "Crispy South Indian crepe with spiced potato filling.", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=700&q=80" },
    { name: "Chole Bhature", desc: "Spiced chickpea curry served with fluffy fried bhature.", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=700&q=80" },
    { name: "Dal Tadka", desc: "Yellow lentils tempered with ghee, cumin, and garlic.", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80" },
    { name: "Palak Paneer", desc: "Creamy spinach curry cooked with tender cottage cheese.", image: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?auto=format&fit=crop&w=700&q=80" },
    { name: "Idli Sambar", desc: "Steamed rice cakes served with lentil sambar and chutney.", image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=700&q=80" },
    { name: "Rajma Chawal", desc: "Red kidney bean curry paired with steamed basmati rice.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=700&q=80" },
    { name: "Aloo Paratha", desc: "Stuffed whole-wheat flatbread served with butter and curd.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80" },
    { name: "Pav Bhaji", desc: "Spiced mashed vegetable medley served with toasted pav.", image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=700&q=80" },
    { name: "Dhokla", desc: "Soft steamed savory gram-flour snack from Gujarat.", image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=700&q=80" },
    { name: "Samosa", desc: "Crispy triangular pastry filled with spiced potatoes and peas.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZz8vxBYZhoKxnS67sG7Npw2F2WDB4dGJ9NwU1RiF5KA&s=10" },
    { name: "Veg Biryani", desc: "Aromatic basmati rice cooked with mixed vegetables and spices.", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80" },
    { name: "Kadai Paneer", desc: "Paneer tossed with bell peppers, onions, and freshly ground spices.", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=700&q=80" },
    { name: "Baingan Bharta", desc: "Smoky roasted eggplant mash cooked with herbs and tomatoes.", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=700&q=80" },
    { name: "Poha", desc: "Light flattened rice snack with mustard seeds, curry leaves, and peanuts.", image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=700&q=80" },
    { name: "Upma", desc: "Savory semolina porridge with vegetables and roasted nuts.", image: "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=700&q=80" },
    { name: "Malai Kofta", desc: "Soft paneer and potato dumplings in a mild creamy gravy.", image: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=700&q=80" },
    { name: "Gobi Manchurian", desc: "Crispy cauliflower florets tossed in tangy Indo-Chinese sauce.", image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80" },
    { name: "Gulab Jamun", desc: "Warm milk-solid dumplings soaked in cardamom sugar syrup.", image: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&w=700&q=80" },
    { name: "Rasmalai", desc: "Soft cottage cheese patties chilled in saffron-pistachio milk.", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80" },
    { name: "Misal Pav", desc: "Spicy sprouted lentil curry topped with farsan and served with pav.", image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=700&q=80" },
    { name: "Vada Pav", desc: "Spiced potato fritter inside a soft bun with chutneys.", image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=80" },
    { name: "Pani Puri", desc: "Crispy hollow puris filled with tangy mint water and spiced fillings.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80" },
    { name: "Kheer", desc: "Creamy rice pudding slow-cooked with milk, cardamom, and dry fruits.", image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=700&q=80" },
    { name: "Veg Thali", desc: "Complete platter with dal, sabzi, roti, rice, salad, and dessert.", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80" }
];

const foodsData = Array.from({ length: 50 }, (_, index) => {
    const item = vegetarianFoods[index % vegetarianFoods.length];
    return {
        name: index < vegetarianFoods.length ? item.name : `${item.name} Special #${index + 1}`,
        description: item.desc,
        image: item.image
    };
});

const hotelListEl = document.getElementById("hotel-list");
const foodListEl = document.getElementById("food-list");

if (hotelListEl) {
    hotelListEl.innerHTML = hotelsData.map(hotel => `
        <div class="catalogue-card">
            <img src="${hotel.image}" alt="${hotel.name}">
            <div class="catalogue-content">
                <h3>${hotel.name}</h3>
                <p><b>Location:</b> ${hotel.location}</p>
                <p><b>Facilities:</b> ${hotel.facilities}</p>
                <p><b>Rating:</b> ${hotel.rating}</p>
                <p><b>Price:</b> ${hotel.price}</p>
            </div>
        </div>
    `).join("");
}

if (foodListEl) {
    foodListEl.innerHTML = foodsData.map(food => `
        <div class="catalogue-card">
            <img src="${food.image}" alt="${food.name}">
            <div class="catalogue-content">
                <h3>${food.name}</h3>
                <p>${food.description}</p>
            </div>
        </div>
    `).join("");
}