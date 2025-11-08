import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { addItem, currencyINR } from '../lib/cart';
import Toast from '../components/Toast';

const items = [
    // Veg items
    { id: 'samosa', name: 'Samosa (2 pcs)', price: 40, img: 'http://www.zedamagazine.com/wp-content/uploads/2018/06/Indian-Food-Samosa-Dish-HD-Wallpapers.jpg', chips: ['veg','mild'], type: 'junk', category: 'junk', desc: 'Crispy pastry filled with spiced potatoes and peas.' },
    { id: 'pavbhaji', name: 'Pav Bhaji', price: 90, img: 'https://pipingpotcurry.com/wp-content/uploads/2017/04/Pav-Bhaji-in-Instant-Pot_-2.jpg', chips: ['veg'], type: 'junk', category: 'junk', desc: 'Buttery buns served with tangy spiced mashed veggies.' },
    { id: 'vadapav', name: 'Vada Pav', price: 35, img: 'https://img.freepik.com/premium-photo/indian-famous-street-food-vada-pav_55610-2880.jpg?w=1480', chips: ['veg','hot'], type: 'junk', category: 'junk', desc: 'Mumbai-style potato fritter in a soft bun with chutneys.' },
    { id: 'cholebhature', name: 'Chole Bhature', price: 120, img: 'https://static.vecteezy.com/system/resources/previews/015/933/288/large_2x/chole-bhature-is-a-north-indian-food-dish-a-combination-of-chana-masala-and-bhatura-or-puri-free-photo.jpg', chips: ['veg'], type: 'junk', category: 'junk', desc: 'Fluffy bhature with rich, spicy chickpea curry.' },
    { id: 'bhelpuri', name: 'Bhel Puri', price: 50, img: 'https://www.livofy.com/health/wp-content/uploads/2023/06/Untitled-design-4-2-1024x576.png', chips: ['veg','mild'], type: '', category: 'junk', desc: 'Crisp puffed rice with chutneys, onions, sev—tangy and light.' },
    { id: 'samosachaat', name: 'Samosa Chaat', price: 60, img: 'https://cdn.grofers.com/assets/search/usecase/banner/samosa_chaat_01.png', chips: ['veg','medium'], type: 'junk', category: 'junk', desc: 'Crushed samosa topped with chole, yogurt, and chutneys.' },
    { id: 'paneerpakora', name: 'Paneer Pakora', price: 90, img: 'https://pipingpotcurry.com/wp-content/uploads/2022/10/Paneer-Pakora-Recipe-Piping-Pot-Curry.jpg', chips: ['veg','protein'], type: 'junk', category: 'junk', desc: 'Cottage cheese fritters in spiced gram batter.' },
    { id: 'frenchfries', name: 'French Fries', price: 80, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/French_Fries.JPG/640px-French_Fries.JPG', chips: ['veg'], type: 'junk', category: 'junk', desc: 'Crispy golden potato fries with seasoning.' },
    { id: 'cheeseballs', name: 'Cheese Balls', price: 100, img: 'https://thumbs.dreamstime.com/b/fried-potato-cheese-balls-croquettes-spices-black-plate-over-dark-stone-background-unhealthy-food-top-view-147776542.jpg', chips: ['veg'], type: 'junk', category: 'junk', desc: 'Deep-fried cheese balls with a crispy coating.' },
    { id: 'pizzaslice', name: 'Pizza Slice', price: 120, img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Eq_it-na_pizza-margherita_sep2005_sml.jpg/640px-Eq_it-na_pizza-margherita_sep2005_sml.jpg', chips: ['veg'], type: 'junk', category: 'junk', desc: 'Cheesy pizza slice with toppings.' },
    
    // Additional Veg items
    { id: 'paneerbuttermasala', name: 'Paneer Butter Masala', price: 160, img: 'https://myfoodstory.com/wp-content/uploads/2021/10/Paneer-Butter-Masala-1-2.jpg', chips: ['veg','protein'], type: 'veg', category: 'veg', desc: 'Creamy tomato gravy with soft paneer cubes and butter.' },
    { id: 'vegbiryani', name: 'Veg Biryani', price: 140, img: 'https://www.parentmap.com/images/article/7146/biryani.jpg', chips: ['veg','balanced'], type: 'veg', category: 'veg', desc: 'Fragrant basmati rice cooked with mixed vegetables and aromatic spices.' },
    { id: 'masaladosa', name: 'Masala Dosa', price: 110, img: 'https://img.freepik.com/premium-photo/masala-dosa-this-is-popular-south-indian-dosa-variety-made-with-potato-filling-known-as-masala-dosa-is-made-by-spreading-thin-layer-fermented-rice-lentil-batter-hot-griddle_57665-25046.jpg?w=2000', chips: ['veg','mild'], type: 'veg', category: 'veg', desc: 'Crispy rice crepe filled with spiced potato filling, served with chutney and sambar.' },
    { id: 'alooparatha', name: '3 Aloo Parathas with Curd ', price: 90, img: 'https://i.pinimg.com/originals/af/83/49/af8349c33cc194911e3870097f79b0d5.jpg', chips: ['veg'], type: 'veg', category: 'veg', desc: 'Whole wheat flatbread stuffed with spiced potatoes, served with fresh curd.' },
    { id: 'vegburger', name: 'Veg Burger', price: 60, img: 'https://www.recipetocook.co.uk/wp-content/uploads/2024/04/veggie-burger-recipe.jpg', chips: ['veg'], type: 'veg', category: 'veg', desc: 'Vegetable patty with lettuce, tomato, and sauce in a soft bun.' },
    { id: 'paneertikka', name: 'Paneer Tikka', price: 150, img: 'https://img.freepik.com/premium-photo/juicy-tandoori-paneer-tikka-white-background-paneer-tikka-image-photography_1020697-118609.jpg?w=2000', chips: ['veg','protein'], type: 'veg', category: 'veg', desc: 'Marinated paneer cubes grilled to perfection with bell peppers and onions.' },
    { id: 'friedricemanchurian', name: 'Fried Rice with Manchurian', price: 130, img: 'https://i.ytimg.com/vi/m6trw3n-zEQ/maxresdefault.jpg', chips: ['veg'], type: 'veg', category: 'veg', desc: 'Stir-fried rice served with vegetable manchurian balls in tangy sauce.' },
    { id: 'dalmakhani', name: 'Dal Makhani with Rice', price: 120, img: 'https://media.istockphoto.com/photos/dal-makhani-daal-makhanidal-makhni-with-plain-basmati-rice-picture-id531008130?k=6&m=531008130&s=612x612&w=0&h=0nIv-u-DIB8d73ZrK6fUOIxiYb_yGFCSXCI78FVzBCc=', chips: ['veg','protein'], type: 'veg', category: 'veg', desc: 'Creamy black lentils cooked overnight, served with steamed rice.' },
    { id: 'matarpaneer', name: 'Matar Paneer', price: 140, img: 'https://recipes.timesofindia.com/photo/53251884.cms', chips: ['veg','protein'], type: 'veg', category: 'veg', desc: 'Paneer and green peas in a rich tomato-based gravy with aromatic spices.' },
    { id: 'mixvegcurry', name: 'Mix Veg Curry', price: 130, img: 'https://shwetainthekitchen.com/wp-content/uploads/2023/03/mixed-vegetable-curry.jpg', chips: ['veg','balanced'], type: 'veg', category: 'veg', desc: 'Assorted vegetables cooked in a flavorful curry sauce.' },
    { id: 'Palak Panner', name: 'Palak Panner', price: 250, img: 'https://www.chefajaychopra.com/assets/img/recipe/1-1666433552palakpaneer1webp.webp', chips: ['veg','balanced'], type: 'veg', category: 'veg', desc: 'nutritious North Indian dish made with paneer  cooked in a smooth, creamy spinach gravy.' },
    { id: 'Rajma Chawal', name: 'Rajma Chawal', price: 100, img: 'https://stackeatfoods.com/wp-content/uploads/2024/01/34_Rajma_Chawal.png', chips: ['veg','balanced'], type: 'veg', category: 'veg', desc: 'A comforting North Indian dish of spiced kidney beans served with steamed rice for a wholesome meal.' },



    // Drinks items
    { id: 'chai', name: 'Masala Chai', price: 20, img: 'https://carameltintedlife.com/wp-content/uploads/2021/01/Masala-Chai-.jpg', chips: [], type: 'drinks', category: 'drinks', desc: 'Fragrant spiced tea with milk—perfect for quick breaks.' },
    { id: 'coldcoffee', name: 'Cold Coffee', price: 80, img: 'https://realfood.tesco.com/media/images/RFO-1400x919-IcedCoffee-76221116-2565-4103-9899-89571028018e-0-1400x919.jpg', chips: [], type: 'drinks', category: 'drinks', desc: 'Iced coffee blended smooth; lightly sweet and refreshing.' },
    { id: 'lemonade', name: 'Fresh Lemonade', price: 50, img: 'https://salvagente.co.za/wp-content/uploads/2015/02/lemonade-e-juice.jpg', chips: [], type: 'drinks', category: 'drinks', desc: 'Refreshing lemonade with mint leaves.' },
    { id: 'mango_lassi', name: 'Mango Lassi', price: 70, img: 'https://www.funfoodfrolic.com/wp-content/uploads/2019/04/Mango-lassi-3.jpg', chips: [], type: 'drinks', category: 'drinks', desc: 'Creamy yogurt drink with sweet mango pulp.' },
    { id: 'milkshake', name: 'Milk Shake', price: 80, img: 'https://st3.depositphotos.com/13426218/37412/i/450/depositphotos_374127650-stock-photo-tasty-milk-shake-glass-black.jpg', chips: [], type: 'drinks', category: 'drinks', desc: 'Spiced buttermilk with herbs and spices.' },
    { id: 'hotchocolate', name: 'Hot Chocolate', price: 90, img: 'https://vecinavegetariana.com/wp-content/uploads/2022/11/Chocolate-caliente-especiado-Spiced-hot-chocolate-3.jpg', chips: [], type: 'drinks', category: 'drinks', desc: 'Rich hot chocolate topped with whipped cream.' },
    { id: 'coconutwater', name: 'Fresh Coconut Water', price: 60, img: 'https://thecoconutmama.com/wp-content/uploads/2023/03/is-coconut-water-low-FODMAP-jpg.webp', chips: [], type: 'drinks', category: 'drinks', desc: 'Natural coconut water served in shell.' },
    { id: 'fruitsmoothie', name: 'Mixed Fruit Smoothie', price: 110, img: 'https://lilluna.com/wp-content/uploads/2014/02/fruit-smoothie-resize-14.jpg', chips: [], type: 'drinks', category: 'drinks', desc: 'Blended smoothie with seasonal fruits.' },
    { id: 'Coca Cola', name: 'Coca Cola', price:50, img: 'https://www.thedailymeal.com/img/gallery/the-inspiration-behind-the-shape-of-coca-colas-iconic-original-bottle/intro-1672949640.jpg', chips: [], type: 'drinks', category: 'drinks', desc: 'Fresh your Mood.' },

    // Non-veg items (15)
    { id: 'chickenbiryani', name: 'Chicken Biryani', price: 180, img: 'https://static.vecteezy.com/system/resources/previews/040/703/949/non_2x/ai-generated-royal-feast-master-the-art-of-chicken-biryani-at-home-generative-ai-photo.jpg', chips: ['nonveg','protein'], type: 'nonveg', category: 'snacks', desc: 'Aromatic basmati rice with marinated chicken and spices.' },
    { id: 'butterchicken', name: 'Butter Chicken', price: 200, img: 'https://ms-fox.pl/wp-content/uploads/2019/11/butter-chicken-1.jpg', chips: ['nonveg','mild'], type: 'nonveg', category: 'nonveg', desc: 'Creamy tomato gravy with tender chicken pieces.' },
    { id: 'chickentikka', name: 'Chicken Tikka', price: 160, img: 'https://static01.nyt.com/images/2023/02/02/multimedia/cp-chicken-tikka-pqtk/cp-chicken-tikka-pqtk-jumbo.jpg?quality=75&auto=webp', chips: ['nonveg','hot','protein'], type: 'nonveg', category: 'nonveg', desc: 'Char-grilled chicken chunks with spices.' },
    { id: 'seekhkebab', name: 'Seekh Kebab', price: 150, img: 'https://i.pinimg.com/originals/6b/20/3e/6b203eac916deb02cdee28cb5c68b060.webp', chips: ['nonveg','protein'], type: 'nonveg', category: 'nonveg', desc: 'Skewered minced meat kebabs grilled to perfection.' },
    { id: 'chickenlollipop', name: 'Chicken Lollipop', price: 140, img: 'https://1.bp.blogspot.com/-wUNxg_8CAbc/WD-RxkK1ztI/AAAAAAAAB08/vYrWEUWA6y09G7HasiMJv4c4mOTqEJJqgCLcB/s1600/Chicken%2BLollipop%2BRecipe.JPG', chips: ['nonveg','hot'], type: 'nonveg', category: 'nonveg', desc: 'Crispy, saucy chicken wings appetizer.' },
    { id: 'chickenburger', name: 'Chicken Burger', price: 150, img: 'http://trentapizza.co.uk/wp-content/uploads/2016/07/Buffalo-Chicken-Burger.jpg', chips: ['nonveg'], type: 'nonveg', category: 'nonveg', desc: 'Crispy chicken patty with lettuce and sauce.' },
    { id: 'chicken65', name: 'Chicken 65', price: 160, img: 'https://swatisani.net/kitchen/wp-content/uploads/2014/11/1200px-Chicken_65_Dish.jpg', chips: ['nonveg','hot'], type: 'nonveg', category: 'nonveg', desc: 'South Indian spicy fried chicken bites.' }
  ];

  export default function Menu() {
    const [message, setMessage] = useState('');
    const [activeButton, setActiveButton] = useState('veg'); // 'veg' | 'nonveg' | 'snacks' | 'drinks'
    const [cartCount, setCartCount] = useState(0);
    const navigate = useNavigate();
    function showToast(msg) { setMessage(msg); setTimeout(() => setMessage(''), 1800); }
    useEffect(() => {
      try {
        const c = JSON.parse(localStorage.getItem('dfpe_cart_v1')) || [];
        setCartCount(c.reduce((a,i)=>a+i.quantity,0));
      } catch {}
    }, [message]);

    const filteredItems = useMemo(() => {
      //for activeButton
      if (activeButton === 'veg') {
        return items.filter(i => i.type === 'veg');
      } else if (activeButton === 'nonveg') {
        return items.filter(i => i.type === 'nonveg');
      } else if (activeButton === 'drinks') {
        return items.filter(i => i.category === 'drinks');
      } else if (activeButton === 'junk') {
        return items.filter(i => i.category === 'junk');
      }
      
      return items;
    }, [activeButton]);

  

  return (
    <div className="container">
      <h1 className="page-title">Menu</h1>
       <h5 className="page-subtitle">Ready to Order? </h5>
      <p className="page-subtitle">
Our menu is built for every taste. Use the tabs below to easily switch between Veg, Non-Veg, Junk Food, and Drinks. For your convenience, all listed prices are . Tap "Order" on any item to place it in your cart. Enjoy your meal!</p>
<br></br>
      <section className="menu-section">
        <div className="menu-actions" style={{gap:'8px'}}>
          <button 
            className={activeButton==='veg'?'btn btn-primary':'btn btn-outline'} 
            onClick={()=>setActiveButton('veg')}
            style={{transition: 'all 0.3s ease'}}
          >Veg</button>
          <button 
            className={activeButton==='nonveg'?'btn btn-primary':'btn btn-outline'} 
            onClick={()=>setActiveButton('nonveg')}
            style={{transition: 'all 0.3s ease'}}
          >Non-Veg</button>
          <button 
            className={activeButton==='junk'?'btn btn-primary':'btn btn-outline'} 
            onClick={()=>setActiveButton('junk')}
            style={{transition: 'all 0.3s ease'}}
          >Junk Food</button>
          <button 
            className={activeButton==='drinks'?'btn btn-primary':'btn btn-outline'} 
            onClick={()=>setActiveButton('drinks')}
            style={{transition: 'all 0.3s ease'}}
          >Drinks</button>
        </div>
        <h2 className="section-title">
          {activeButton === 'drinks' ? 'Drinks & Beverages' : 
           activeButton === 'junk' ? 'Junk Food' : 
           activeButton === 'veg' ? 'Vegetarian Items' :
           activeButton === 'nonveg' ? 'Non-Vegetarian Items' : 'Snacks & More'}
        </h2>
        <div className="menu-grid">
          {filteredItems.map(item => (
            <article className="menu-card" key={item.id}>
              <img className="img-guard" loading="lazy" src={item.img} alt={item.name} />
              <div className="menu-info">
                <h3>{item.name}</h3>
                <p className="desc">{item.desc}</p>
                <div className="chips">
                  {item.chips.map(c => <span key={c} className={`chip ${c}`}>{c === 'nonveg' ? 'Non-Veg' : c[0].toUpperCase()+c.slice(1)}</span>)}
                </div>
                <p className="price">{currencyINR(item.price)}</p>
                <button className="btn btn-primary add-btn" onClick={() => { addItem(item); showToast(`${item.name} added to cart`); setCartCount(v=>v+1); }}>Order</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {cartCount > 0 && (
        <button
          onClick={() => navigate('/order')}
          style={{
            position:'fixed', right:16, bottom:16, zIndex:1000,
            borderRadius:9999, padding:'12px 18px', border:'1px solid var(--border)',
            background:'linear-gradient(135deg, var(--brand), var(--brand-2))', color:'#1a1300', fontWeight:700
          }}
        >Go to Order ({cartCount})</button>
      )}

      

      <Toast message={message} />
    </div>
  );
}


