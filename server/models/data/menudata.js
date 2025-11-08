const menuData = [
    // --- Junk / Appetizers ---
    {
        name: 'Samosa (2 pcs)',
        description: 'Crispy pastry filled with spiced potatoes and peas.',
        price: 40,
        category: 'Appetizer',
        imagePath: 'http://www.zedamagazine.com/wp-content/uploads/2018/06/Indian-Food-Samosa-Dish-HD-Wallpapers.jpg',
        isAvailable: true
    },
    {
        name: 'Pav Bhaji',
        description: 'Buttery buns served with tangy spiced mashed veggies.',
        price: 90,
        category: 'Main Course',
        imagePath: 'https://pipingpotcurry.com/wp-content/uploads/2017/04/Pav-Bhaji-in-Instant-Pot_-2.jpg',
        isAvailable: true
    },
    {
        name: 'Vada Pav',
        description: 'Mumbai-style potato fritter in a soft bun with chutneys.',
        price: 35,
        category: 'Appetizer',
        imagePath: 'https://img.freepik.com/premium-photo/indian-famous-street-food-vada-pav_55610-2880.jpg?w=1480',
        isAvailable: true
    },
    {
        name: 'Chole Bhature',
        description: 'Fluffy bhature with rich, spicy chickpea curry.',
        price: 120,
        category: 'Main Course',
        imagePath: 'https://static.vecteezy.com/system/resources/previews/015/933/288/large_2x/chole-bhature-is-a-north-indian-food-dish-a-combination-of-chana-masala-and-bhatura-or-puri-free-photo.jpg',
        isAvailable: true
    },
    {
        name: 'Bhel Puri',
        description: 'Crisp puffed rice with chutneys, onions, sev—tangy and light.',
        price: 50,
        category: 'Appetizer',
        imagePath: 'https://www.livofy.com/health/wp-content/uploads/2023/06/Untitled-design-4-2-1024x576.png',
        isAvailable: true
    },
    {
        name: 'Samosa Chaat',
        description: 'Crushed samosa topped with chole, yogurt, and chutneys.',
        price: 60,
        category: 'Appetizer',
        imagePath: 'https://cdn.grofers.com/assets/search/usecase/banner/samosa_chaat_01.png',
        isAvailable: true
    },
    {
        name: 'Paneer Pakora',
        description: 'Cottage cheese fritters in spiced gram batter.',
        price: 90,
        category: 'Appetizer',
        imagePath: 'https://pipingpotcurry.com/wp-content/uploads/2022/10/Paneer-Pakora-Recipe-Piping-Pot-Curry.jpg',
        isAvailable: true
    },
    {
        name: 'French Fries',
        description: 'Crispy golden potato fries with seasoning.',
        price: 80,
        category: 'Side', 
        imagePath: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/French_Fries.JPG/640px-French_Fries.JPG',
        isAvailable: true
    },
    {
        name: 'Cheese Balls',
        description: 'Deep-fried cheese balls with a crispy coating.',
        price: 100,
        category: 'Appetizer',
        imagePath: 'https://thumbs.dreamstime.com/b/fried-potato-cheese-balls-croquettes-spices-black-plate-over-dark-stone-background-unhealthy-food-top-view-147776542.jpg',
        isAvailable: true
    },
    {
        name: 'Pizza Slice',
        description: 'Cheesy pizza slice with toppings.',
        price: 120,
        category: 'Main Course',
        imagePath: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Eq_it-na_pizza-margherita_sep2005_sml.jpg/640px-Eq_it-na_pizza-margherita_sep2005_sml.jpg',
        isAvailable: true
    },
    
    // --- Vegetarian Main Courses ---
    {
        name: 'Paneer Butter Masala',
        description: 'Creamy tomato gravy with soft paneer cubes and butter.',
        price: 160,
        category: 'Main Course',
        imagePath: 'https://myfoodstory.com/wp-content/uploads/2021/10/Paneer-Butter-Masala-1-2.jpg',
        isAvailable: true
    },
    {
        name: 'Veg Biryani',
        description: 'Fragrant basmati rice cooked with mixed vegetables and aromatic spices.',
        price: 140,
        category: 'Main Course',
        imagePath: 'https://www.parentmap.com/images/article/7146/biryani.jpg',
        isAvailable: true
    },
    {
        name: 'Masala Dosa',
        description: 'Crispy rice crepe filled with spiced potato filling, served with chutney and sambar.',
        price: 110,
        category: 'Main Course',
        imagePath: 'https://img.freepik.com/premium-photo/masala-dosa-this-is-popular-south-indian-dosa-variety-made-with-potato-filling-known-as-masala-dosa-is-made-by-spreading-thin-layer-fermented-rice-lentil-batter-hot-griddle_57665-25046.jpg?w=2000',
        isAvailable: true
    },
    {
        name: '3 Aloo Parathas with Curd',
        description: 'Whole wheat flatbread stuffed with spiced potatoes, served with fresh curd.',
        price: 90,
        category: 'Main Course',
        imagePath: 'https://i.pinimg.com/originals/af/83/49/af8349c33cc194911e3870097f79b0d5.jpg',
        isAvailable: true
    },
    {
        name: 'Veg Burger',
        description: 'Vegetable patty with lettuce, tomato, and sauce in a soft bun.',
        price: 60,
        category: 'Main Course',
        imagePath: 'https://www.recipetocook.co.uk/wp-content/uploads/2024/04/veggie-burger-recipe.jpg',
        isAvailable: true
    },
    {
        name: 'Paneer Tikka',
        description: 'Marinated paneer cubes grilled to perfection with bell peppers and onions.',
        price: 150,
        category: 'Appetizer',
        imagePath: 'https://img.freepik.com/premium-photo/juicy-tandoori-paneer-tikka-white-background-paneer-tikka-image-photography_1020697-118609.jpg?w=2000',
        isAvailable: true
    },
    {
        name: 'Fried Rice with Manchurian',
        description: 'Stir-fried rice served with vegetable manchurian balls in tangy sauce.',
        price: 130,
        category: 'Main Course',
        imagePath: 'https://i.ytimg.com/vi/m6trw3n-zEQ/maxresdefault.jpg',
        isAvailable: true
    },
    {
        name: 'Dal Makhani with Rice',
        description: 'Creamy black lentils cooked overnight, served with steamed rice.',
        price: 120,
        category: 'Main Course',
        imagePath: 'https://media.istockphoto.com/photos/dal-makhani-daal-makhanidal-makhni-with-plain-basmati-rice-picture-id531008130?k=6&m=531008130&s=612x612&w=0&h=0nIv-u-DIB8d73ZrK6fUOIxiYb_yGFCSXCI78FVzBCc=',
        isAvailable: true
    },
    {
        name: 'Matar Paneer',
        description: 'Paneer and green peas in a rich tomato-based gravy with aromatic spices.',
        price: 140,
        category: 'Main Course',
        imagePath: 'https://recipes.timesofindia.com/photo/53251884.cms',
        isAvailable: true
    },
    {
        name: 'Mix Veg Curry',
        description: 'Assorted vegetables cooked in a flavorful curry sauce.',
        price: 130,
        category: 'Main Course',
        imagePath: 'https://shwetainthekitchen.com/wp-content/uploads/2023/03/mixed-vegetable-curry.jpg',
        isAvailable: true
    },
    
    // --- Drinks ---
    {
        name: 'Masala Chai',
        description: 'Fragrant spiced tea with milk—perfect for quick breaks.',
        price: 20,
        category: 'Drink',
        imagePath: 'https://carameltintedlife.com/wp-content/uploads/2021/01/Masala-Chai-.jpg',
        isAvailable: true
    },
    {
        name: 'Cold Coffee',
        description: 'Iced coffee blended smooth; lightly sweet and refreshing.',
        price: 80,
        category: 'Drink',
        imagePath: 'https://realfood.tesco.com/media/images/RFO-1400x919-IcedCoffee-76221116-2565-4103-9899-89571028018e-0-1400x919.jpg',
        isAvailable: true
    },
    {
        name: 'Fresh Lemonade',
        description: 'Refreshing lemonade with mint leaves.',
        price: 50,
        category: 'Drink',
        imagePath: 'https://salvagente.co.za/wp-content/uploads/2015/02/lemonade-e-juice.jpg',
        isAvailable: true
    },
    {
        name: 'Mango Lassi',
        description: 'Creamy yogurt drink with sweet mango pulp.',
        price: 70,
        category: 'Drink',
        imagePath: 'https://www.funfoodfrolic.com/wp-content/uploads/2019/04/Mango-lassi-3.jpg',
        isAvailable: true
    },
    {
        name: 'Milk Shake',
        description: 'Blended milkshake of your choice (e.g., chocolate, vanilla).', 
        price: 80,
        category: 'Drink',
        imagePath: 'https://st3.depositphotos.com/13426218/37412/i/450/depositphotos_374127650-stock-photo-tasty-milk-shake-glass-black.jpg',
        isAvailable: true
    },
    {
        name: 'Hot Chocolate',
        description: 'Rich hot chocolate topped with whipped cream.',
        price: 90,
        category: 'Drink',
        imagePath: 'https://vecinavegetariana.com/wp-content/uploads/2022/11/Chocolate-caliente-especiado-Spiced-hot-chocolate-3.jpg',
        isAvailable: true
    },
    {
        name: 'Fresh Coconut Water',
        description: 'Natural coconut water served in shell.',
        price: 60,
        category: 'Drink',
        imagePath: 'https://thecoconutmama.com/wp-content/uploads/2023/03/is-coconut-water-low-FODMAP-jpg.webp',
        isAvailable: true
    },
    {
        name: 'Mixed Fruit Smoothie',
        description: 'Blended smoothie with seasonal fruits.',
        price: 110,
        category: 'Drink',
        imagePath: 'https://lilluna.com/wp-content/uploads/2014/02/fruit-smoothie-resize-14.jpg',
        isAvailable: true
    },

    // --- Non-Veg Items ---
    {
        name: 'Chicken Biryani',
        description: 'Aromatic basmati rice with marinated chicken and spices.',
        price: 180,
        category: 'Main Course',
        imagePath: 'https://static.vecteezy.com/system/resources/previews/040/703/949/non_2x/ai-generated-royal-feast-master-the-art-of-chicken-biryani-at-home-generative-ai-photo.jpg',
        isAvailable: true
    },
    {
        name: 'Butter Chicken',
        description: 'Creamy tomato gravy with tender chicken pieces.',
        price: 200,
        category: 'Main Course',
        imagePath: 'https://ms-fox.pl/wp-content/uploads/2019/11/butter-chicken-1.jpg',
        isAvailable: true
    },
    {
        name: 'Chicken Tikka',
        description: 'Char-grilled chicken chunks with spices.',
        price: 160,
        category: 'Appetizer',
        imagePath: 'https://static01.nyt.com/images/2023/02/02/multimedia/cp-chicken-tikka-pqtk/cp-chicken-tikka-pqtk-jumbo.jpg?quality=75&auto=webp',
        isAvailable: true
    },
    {
        name: 'Seekh Kebab',
        description: 'Skewered minced meat kebabs grilled to perfection.',
        price: 150,
        category: 'Appetizer',
        imagePath: 'https://i.pinimg.com/originals/6b/20/3e/6b203eac916deb02cdee28cb5c68b060.webp',
        isAvailable: true
    },
    {
        name: 'Chicken Lollipop',
        description: 'Crispy, saucy chicken wings appetizer.',
        price: 140,
        category: 'Appetizer',
        imagePath: 'https://i.ibb.co/L8y2NfS/chicken-lollipop.jpg', // Placeholder for a broken URL
        isAvailable: true
    },
    {
        name: 'Chicken Burger',
        description: 'Crispy chicken patty with lettuce and sauce.',
        price: 150,
        category: 'Main Course',
        imagePath: 'http://trentapizza.co.uk/wp-content/uploads/2016/07/Buffalo-Chicken-Burger.jpg',
        isAvailable: true
    },
    {
        name: 'Chicken 65',
        description: 'South Indian spicy fried chicken bites.',
        price: 160,
        category: 'Appetizer',
        imagePath: 'https://swatisani.net/kitchen/wp-content/uploads/2014/11/1200px-Chicken_65_Dish.jpg',
        isAvailable: true
    }
];

module.exports = menuData;