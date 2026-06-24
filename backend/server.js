const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const { MongoMemoryServer } = require('mongodb-memory-server');

const Restaurant = require('./models/Restaurant');
const MenuItem = require('./models/MenuItem');
const Order = require('./models/Order');
const User = require('./models/User');

const app = express();
const port = process.env.PORT || 5050; // Changed to 5050 to avoid common Windows port conflicts 
const JWT_SECRET = process.env.JWT_SECRET || 'supersecret_bhookmitao_key_2026';

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Auth Middleware
const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization');
  if (!token) return res.status(401).json({ error: 'No token, authorization denied' });
  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), JWT_SECRET);
    req.user = decoded;
    next();
  } catch (e) {
    res.status(400).json({ error: 'Token is not valid' });
  }
};

async function startServer() {
  const mongoServer = await MongoMemoryServer.create();
  const MONGO_URI = process.env.MONGO_URI || mongoServer.getUri();
  
  mongoose.connect(MONGO_URI)
    .then(async () => {
      console.log(`BHOOK MITAO MongoDB Memory Server connected at ${MONGO_URI}`);
      await seedDatabase();
      app.listen(port, () => {
        console.log(`BHOOK MITAO Backend server running on port: ${port}`);
        console.log(`Ready to serve restaurants and dishes!`);
      });
    })
    .catch(err => {
      console.error('MongoDB connection error:', err);
      process.exit(1);
    });
}

// Seed Database Highly Diverse Logic
async function seedDatabase() {
  try {
    const count = await Restaurant.countDocuments();
    if (count < 10) {
      console.log('Seeding massive diverse database with 56 unique restaurants...');
      await Restaurant.deleteMany({});
      await MenuItem.deleteMany({});
    
    const cats = [
      { name: "Biryani", pft: "₹450 for two" },
      { name: "Pizza", pft: "₹600 for two" },
      { name: "Burger", pft: "₹350 for two" },
      { name: "Thali", pft: "₹400 for two" },
      { name: "Chinese", pft: "₹500 for two" },
      { name: "Sweets", pft: "₹300 for two" },
      { name: "Cakes", pft: "₹800 for two" },
      { name: "Beverages", pft: "₹200 for two" }
    ];



    const restaurantNames = {
      "Biryani": ["The Biryani Life", "Behrouz Biryani", "Paradise Biryani", "Biryani By Kilo", "Royal Biryani House", "Ziyafet", "Grand Biryani", "Hyderabad Junction"],
      "Pizza": ["La Pino'z Pizza", "Pizza Hut", "Domino's", "Ovenstory Pizza", "The Pizza Company", "Nomad Pizza", "Cali's Pizza", "Midnight Pizza"],
      "Burger": ["Burger King", "McDonald's", "Wendys", "The Burger Club", "Wat-A-Burger", "Burger Singh", "Five Guys", "Classic Burger"],
      "Thali": ["Khandani Rajdhani", "Panchavati Gaurav", "Shree Rathnam", "Annapoorna", "Bhojanam", "Thali House", "Village Thali", "Royal Thali"],
      "Chinese": ["Chowman", "Wow! Momo", "The Monk", "Asian Wok", "Panda Express", "China Town", "Noodle Station", "Drums of Heaven"],
      "Sweets": ["Haldiram's", "Bikanervala", "Om Sweets", "Gowardhan", "Aggarwal Sweets", "Chhappan Bhog", "Mithaiwala", "Sweet Truth"],
      "Cakes": ["The Baking Girl", "Bakingo", "Cake Zone", "Anytime Cake", "Sweet Chariot", "Winni", "Cakes & More", "Pastry Palace"],
      "Beverages": ["Keventers", "Smoothie Bar", "The Juice Shop", "Cafe Coffee Day", "Starbucks", "Tea Post", "Coolers", "Frozen Bottle"]
    };

    const menuItemsData = {
      "Biryani": [
        { name: "Dum Handi Biryani", price: 350, keywords: "biryani,handi", isVeg: true },
        { name: "Hyderabadi Chicken Biryani", price: 380, keywords: "biryani,chicken", isVeg: false },
        { name: "Lucknowi Mutton Biryani", price: 450, keywords: "biryani,mutton", isVeg: false },
        { name: "Veg Paneer Biryani", price: 280, keywords: "biryani,paneer", isVeg: true },
        { name: "Egg Dum Biryani", price: 250, keywords: "biryani,egg", isVeg: false }
      ],
      "Pizza": [
        { name: "Farmhouse Pizza", price: 350, keywords: "pizza,vegetables", isVeg: true },
        { name: "Peppy Paneer Pizza", price: 380, keywords: "pizza,paneer", isVeg: true },
        { name: "Chicken Dominator", price: 450, keywords: "pizza,chicken", isVeg: false },
        { name: "Margherita Classic", price: 250, keywords: "pizza,cheese", isVeg: true },
        { name: "Veggie Paradise", price: 330, keywords: "pizza,veggie", isVeg: true }
      ],
      "Burger": [
        { name: "Crispy Veg Burger", price: 150, keywords: "burger,crispy", isVeg: true },
        { name: "Maharaja Mac", price: 250, keywords: "burger,large", isVeg: false },
        { name: "Whopper", price: 220, keywords: "burger,flame-broiled", isVeg: false },
        { name: "Chicken Zinger", price: 180, keywords: "burger,chicken", isVeg: false },
        { name: "Paneer King", price: 170, keywords: "burger,paneer", isVeg: true }
      ],
      "Thali": [
        { name: "Special Rajasthani Thali", price: 450, keywords: "thali,rajasthani", isVeg: true },
        { name: "North Indian Maharaja Thali", price: 500, keywords: "thali,maharaja", isVeg: true },
        { name: "South Indian Special Thali", price: 380, keywords: "thali,south-indian", isVeg: true },
        { name: "Dal Baati Churma Dish", price: 280, keywords: "thali,dal-baati", isVeg: true },
        { name: "Executive Veg Meal", price: 220, keywords: "thali,executive", isVeg: true }
      ],
      "Chinese": [
        { name: "Veg Hakka Noodles", price: 180, keywords: "noodles,hakka", isVeg: true },
        { name: "Manchurian Gravy", price: 220, keywords: "manchurian,gravy", isVeg: true },
        { name: "Honey Chili Potato", price: 190, keywords: "chili-potato", isVeg: true },
        { name: "Momos Steam/Fried", price: 120, keywords: "momos,chinese", isVeg: true },
        { name: "Schezwan Fried Rice", price: 170, keywords: "fried-rice", isVeg: true }
      ],
      "Sweets": [
        { name: "Gulab Jamun (2pcs)", price: 80, keywords: "gulab-jamun", isVeg: true },
        { name: "Rasmalai (2pcs)", price: 120, keywords: "rasmalai", isVeg: true },
        { name: "Kaju Katli (250g)", price: 300, keywords: "kaju-katli", isVeg: true },
        { name: "Motichoor Ladoo (4pcs)", price: 150, keywords: "ladoo", isVeg: true },
        { name: "Gajar Ka Halwa", price: 140, keywords: "gajar-halwa", isVeg: true }
      ],
      "Cakes": [
        { name: "Choco Lava Cake", price: 90, keywords: "lava-cake,chocolate", isVeg: true },
        { name: "Black Forest Cake (500g)", price: 550, keywords: "cake,black-forest", isVeg: true },
        { name: "Red Velvet Pastry", price: 140, keywords: "cake,red-velvet", isVeg: true },
        { name: "Pinata Cake", price: 850, keywords: "cake,pinata", isVeg: true },
        { name: "Fruit Cake", price: 480, keywords: "cake,fruit", isVeg: true }
      ],
      "Beverages": [
        { name: "Cold Coffee", price: 150, keywords: "cold-coffee", isVeg: true },
        { name: "Virgin Mojito", price: 120, keywords: "mojito", isVeg: true },
        { name: "Oreo Shake", price: 180, keywords: "oreo-shake", isVeg: true },
        { name: "Masala Chai", price: 40, keywords: "masala-chai", isVeg: true },
        { name: "Fresh Lime Soda", price: 90, keywords: "lime-soda", isVeg: true }
      ]
    };

    const unsplashLibrary = {
      "Biryani": ["photo-1589302168068-964692d93d71", "photo-1633945274405-b6c8069047b0", "photo-1563379091339-03b21bc4a4f8", "photo-1631515243349-e1cd75f1da8b", "photo-1642824639913-c357778b40be", "photo-1542367592817-f273db01e828", "photo-1589301760014-a9291b97951d", "photo-1599813589252-9b2f6efac2c3", "photo-1633945274020-f47d48352528"],
      "Pizza": ["photo-1513104890138-7c749659a591", "photo-1571066811402-9d8d77596fb4", "photo-1574071318508-1cdbad80ad50", "photo-1593560708920-61dd98c46a4e", "photo-1604381536136-df5fbaebf2e4", "photo-1565299624946-b28f40a0ae38", "photo-1534308983496-4fabb1a015ce", "photo-1576458088443-04a19bb13da6", "photo-1590947132387-155cc353ce98"],
      "Burger": ["photo-1568901346375-23c9450c58cd", "photo-1571091718767-18b5b1457add", "photo-1499125561052-0fb4a8a55b1d", "photo-1550547660-d9450f859349", "photo-1586190848861-99aa4a171e90", "photo-1553979459-d2229ba7433b", "photo-1594212202206-444af26e2eb9", "photo-1551782450-4824e4c2755e", "photo-1603064752734-4c48eff53d05"],
      "Thali": ["photo-1546833999-b9f581a1996d", "photo-1626777552726-4a6b54c97eb4", "photo-1601050690597-df056fb1d745", "photo-1585937421612-70a0f285573e", "photo-1565557612660-59be9ec00acb", "photo-1606491956689-2ea866880c84", "photo-1621216503934-8ab3afdc8e49", "photo-1603513360408-de9fbf9ccb64", "photo-1589301760014-a9291b97951d"],
      "Chinese": ["photo-1585032226651-759b368d7246", "photo-1552611052-33e04de081de", "photo-1525755662778-989d0524087e", "photo-1544435253-f0eded333036", "photo-1565557612660-59be9ec00acb", "photo-1555126634-4af62ab326ce", "photo-1563245372-f2175a3cb5b2", "photo-1534422298391-e4f8c871265b", "photo-1617093725458-1d2a13ccadcc"],
      "Sweets": ["photo-1589119908993-4d9fe8ad20f2", "photo-1523365280197-f1783db9fe62", "photo-1576618148400-f54bed99fcfd", "photo-1542826438-bd32f43d626f", "photo-1605807646549-3ae8e94a86eb", "photo-1578985545062-69928b1d9587", "photo-1615486171449-d7bcce7ac544", "photo-1601050690597-df056fb1d745", "photo-1551024601-bec78aea704b"],
      "Cakes": ["photo-1578985545062-69928b1d9587", "photo-1535141192574-5d4897c12636", "photo-1565958011703-44f9829ba187", "photo-1551024506-0bccd828d307", "photo-1588195538320-062402127db8", "photo-1571115177098-24ea14820dc7", "photo-1606313564200-e75d5e30476c", "photo-1557925923-33b251d59648", "photo-1464349095034-e3f9d5059d18"],
      "Beverages": ["photo-1544145945-f904253d0c7b", "photo-1556679343-c7306c1976bc", "photo-1548191265-cc0599a18115", "photo-1497515114629-f71d768fd07c", "photo-1513558161293-cdaf765ed2fd", "photo-1550130985-30c80d853e8d", "photo-1499557434771-460d37eac4bc", "photo-1546227091-a185b1c8f17a", "photo-1536964177431-b75d710ac697"]
    };

    const newRestaurants = [];
    const newMenuItems = [];
    
    let resIdCounter = 1000;
    let itemIdCounter = 5000;

    for (let c = 0; c < cats.length; c++) {
        const cat = cats[c];
        const names = restaurantNames[cat.name];
        const items = menuItemsData[cat.name];
        const photoPool = unsplashLibrary[cat.name];
        
        for (let i = 0; i < 3; i++) {
            const resId = resIdCounter++;
            const distance = (Math.random() * 5 + 0.5).toFixed(1); 
            const rating = (Math.random() * (5.0 - 4.0) + 4.0).toFixed(1);
            
            const resPhoto = photoPool[i * 3 + 0]; // 0, 3, 6

            newRestaurants.push({
                id: resId,
                name: names[i],
                cuisine: cat.name,
                rating: parseFloat(rating),
                delivery_time: `${Math.floor(Math.random()*20 + 20)} min`,
                distance: parseFloat(distance),
                image: `https://images.unsplash.com/${resPhoto}?auto=format&fit=crop&w=800&q=80`,
                offers: Math.random() > 0.5 ? "20% OFF up to ₹100" : (Math.random() > 0.5 ? "Free Delivery" : ""),
                price_for_two: cat.pft
            });

            for(let j=0; j<2; j++) {
                const itemTemplate = items[j % items.length];
                const finalItemId = itemIdCounter++;
                const itemPhoto = photoPool[i * 3 + (j + 1)]; // 1,2 then 4,5 then 7,8

                newMenuItems.push({
                    restaurantId: resId,
                    id: finalItemId,
                    name: itemTemplate.name,
                    price: itemTemplate.price + Math.floor(Math.random() * 50),
                    description: `Delicious ${itemTemplate.name} served hot and fresh at ${names[i]}.`,
                    category: cat.name,
                    image: `https://images.unsplash.com/${itemPhoto}?auto=format&fit=crop&w=500&q=80`,
                    isVeg: itemTemplate.isVeg
                });
            }
        }
    }
    
    console.log(`Prepared ${newRestaurants.length} restaurants and ${newMenuItems.length} menu items for insertion.`);

    try {
      await Restaurant.insertMany(newRestaurants);
      console.log('Restaurants inserted successfully');
      await MenuItem.insertMany(newMenuItems);
      console.log('Menu items inserted successfully');
    } catch (insertError) {
      console.error('Mongoose InsertError:', insertError);
    }

    }
  } catch (error) {
    console.error('Seeding Error (Outer):', error);
  }
}

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ error: 'User already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const role = req.body.role || 'customer';

    user = new User({ name, email, password: hashedPassword, role });
    await user.save();

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'Invalid Credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: 'Invalid Credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Restaurant Routes
app.get('/api/restaurants', async (req, res) => {
  try {
    const restaurants = await Restaurant.find().sort({ id: 1 });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});

app.get('/api/restaurants/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const restaurant = await Restaurant.findOne({ id });
    if (!restaurant) return res.status(404).json({ error: 'Not found' });
    res.json(restaurant);
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});

app.get('/api/menu/:id', async (req, res) => {
  const restaurantId = parseInt(req.params.id);
  try {
    const items = await MenuItem.find({ restaurantId });
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});

// Global dishes by category
app.get('/api/dishes/category/:category', async (req, res) => {
  try {
    const categoryName = req.params.category;
    const catItems = await MenuItem.find({ 
      $or: [
        { category: { $regex: categoryName, $options: 'i' } },
        { name: { $regex: categoryName, $options: 'i' } }
      ]
    }).limit(16);
    res.json(catItems);
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});

app.post('/api/order', authMiddleware, async (req, res) => {
  const { cart, total, address } = req.body;
  try {
    const orderItems = cart.map(item => ({
      productId: item.id,
      name: item.name,
      price: item.price,
      quantity: item.quantity
    }));

    const newOrder = new Order({
      items: orderItems,
      totalAmount: total,
      deliveryAddress: address,
      orderStatus: 'Pending'
    });

    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully!", orderId: newOrder._id });
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});

app.get('/api/orders', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'restaurant') {
      return res.status(403).json({ error: 'Access denied' });
    }
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});

app.put('/api/orders/:id/status', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'restaurant') {
      return res.status(403).json({ error: 'Access denied' });
    }
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { orderStatus: status }, { new: true });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
});

startServer();
