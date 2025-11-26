// backend/sampleRecipes.js
require("dotenv").config();
const mongoose = require("mongoose");
const Recipe = require("./models/recipe"); // make sure this path matches your project

const MONGO = process.env.MONGO_URI || "mongodb://localhost:27017/recipes";

async function connect() {
  try {
    await mongoose.connect(MONGO, {
      // modern mongoose options are automatic; keep minimal
    });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("DB Connection Error:", err);
    process.exit(1);
  }
}

// 50 recipes: 10 Breakfast, 10 Lunch, 10 Snacks, 20 Dinner
const recipes = [
  // ---------- BREAKFAST (10) ----------
  {
    title: "Masala Omelette",
    description: "A spicy, fluffy omelette loaded with onions, tomatoes and green chillies.",
    ingredients: ["Eggs", "Onion", "Tomato", "Green chilli", "Salt", "Pepper"],
    steps: [
      "Beat eggs with salt and pepper.",
      "Saute onions, tomatoes and chillies briefly.",
      "Add beaten eggs and cook until set.",
      "Fold and serve hot."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141"
  },
  {
    title: "Idli Sambhar",
    description: "Soft steamed idlis served with tangy sambhar and coconut chutney.",
    ingredients: ["Idli batter", "Sambar", "Coconut", "Chillies"],
    steps: [
      "Steam idlis until fluffy.",
      "Prepare sambhar and chutney.",
      "Serve idlis with sambhar and chutney."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
  },
  {
    title: "Pesarattu",
    description: "Healthy green gram dosa, crispy and protein-rich.",
    ingredients: ["Green gram", "Ginger", "Green chilli", "Salt"],
    steps: [
      "Soak and grind green gram with ginger and chillies.",
      "Spread batter on tawa and cook until crisp.",
      "Serve with upma or chutney."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1633528447843-8c2043614d00"
  },
  {
    title: "Upma",
    description: "Comforting semolina upma with mustard, curry leaves and vegetables.",
    ingredients: ["Rava", "Onion", "Vegetables", "Mustard", "Curry leaves"],
    steps: [
      "Roast rava lightly.",
      "Saute spices and vegetables.",
      "Add water and rava, cook until fluffy."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1663842658771-d3bbcc1dad0b"
  },
  {
    title: "Medu Vada",
    description: "Crispy urad dal fritters perfect with sambar and chutney.",
    ingredients: ["Urad dal", "Salt", "Pepper", "Curry leaves"],
    steps: [
      "Soak and grind urad dal to batter.",
      "Shape and deep fry until golden.",
      "Serve hot with sambar."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1603052875759-f79a09d5f40c"
  },
  {
    title: "Pancakes with Syrup",
    description: "Fluffy American-style pancakes served warm with maple syrup.",
    ingredients: ["Flour", "Milk", "Egg", "Baking powder", "Syrup"],
    steps: [
      "Mix batter and let rest briefly.",
      "Cook on griddle until golden on both sides.",
      "Serve stacked with syrup and butter."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1587739335643-d51f3a8159e0"
  },
  {
    title: "Poha (Flattened Rice)",
    description: "Light and flavorful flattened rice with peanuts, curry leaves and turmeric.",
    ingredients: ["Poha", "Peanuts", "Onion", "Turmeric", "Curry leaves"],
    steps: [
      "Rinse poha and keep aside.",
      "Saute peanuts, onion and spices.",
      "Add poha and mix, garnish with coriander."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1601924638867-3ec4c18b7e60"
  },
  {
    title: "Aloo Paratha",
    description: "Stuffed potato parathas served hot with butter or curd.",
    ingredients: ["Wheat flour", "Potato", "Spices", "Butter"],
    steps: [
      "Prepare spiced potato filling.",
      "Stuff into dough, roll and cook on tawa.",
      "Serve with butter or curd."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1653971742168-d96fef3e5ba5"
  },
  {
    title: "Ragi Mudde",
    description: "Nutritious finger millet balls typically paired with sambar or curry.",
    ingredients: ["Ragi flour", "Water", "Salt"],
    steps: [
      "Boil water and add ragi flour carefully while stirring.",
      "Cook and shape into balls.",
      "Serve with curry or sambar."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1598866594230-82d49f68308f"
  },
  {
    title: "Fruit Yogurt Bowl",
    description: "Refreshing bowl of yogurt topped with seasonal fruits and nuts.",
    ingredients: ["Yogurt", "Seasonal fruits", "Nuts", "Honey"],
    steps: [
      "Pour yogurt into bowl.",
      "Top with fruits, nuts and a drizzle of honey.",
      "Serve chilled."
    ],
    category: "Breakfast",
    image: "https://images.unsplash.com/photo-1546069901-eacef0df6022"
  },

  // ---------- LUNCH (10) ----------
  {
    title: "Hyderabadi Biryani",
    description: "A royal aromatic biryani layered with tender chicken and fragrant rice.",
    ingredients: ["Basmati rice", "Chicken", "Yogurt", "Spices", "Mint", "Ghee"],
    steps: [
      "Marinate chicken with spices and yogurt.",
      "Layer partially cooked rice and marinated chicken.",
      "Cook on dum until fully done and aromatic."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1604908554042-dc2c5ddc17c3"
  },
  {
    title: "Andhra Chicken Curry",
    description: "A spicy, fiery chicken curry with rich onion-tomato masala.",
    ingredients: ["Chicken", "Onion", "Tomato", "Garlic", "Chili powder"],
    steps: [
      "Fry masala base of onion, tomato and spices.",
      "Add chicken and cook till tender.",
      "Simmer and serve with rice."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1605475123510-8e84bfb143d3"
  },
  {
    title: "Paneer Butter Masala",
    description: "Creamy tomato-based paneer curry with butter and aromatic spices.",
    ingredients: ["Paneer", "Tomato", "Butter", "Cream", "Spices"],
    steps: [
      "Prepare smooth tomato gravy.",
      "Add paneer and cream, simmer till rich.",
      "Garnish and serve with naan."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1601924582971-dc55a41e18b9"
  },
  {
    title: "Rajma Chawal",
    description: "Comforting kidney bean curry served with steamed rice.",
    ingredients: ["Kidney beans", "Tomato", "Onion", "Spices"],
    steps: [
      "Pressure cook rajma until soft.",
      "Prepare masala and add rajma with gravy.",
      "Serve hot with rice."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1589308078059-be1415e4266c"
  },
  {
    title: "Fish Curry (Malabar Style)",
    description: "Coconut-milk based fish curry with tangy tamarind notes.",
    ingredients: ["Fish", "Coconut milk", "Tamarind", "Spices"],
    steps: [
      "Fry spices and add coconut paste.",
      "Add fish and simmer in coconut milk.",
      "Serve with rice or pathiri."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1604908812617-fffaf7cba1cc"
  },
  {
    title: "Chicken Biryani Bowl",
    description: "Quick biryani bowl with succulent chicken pieces and fragrant rice.",
    ingredients: ["Rice", "Chicken", "Spices", "Mint"],
    steps: [
      "Cook rice and chicken separately.",
      "Layer and combine into a bowl with garnishes.",
      "Serve hot."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1579888944886-a1a9d07a7e85"
  },
  {
    title: "Aloo Gobi",
    description: "Simple and homely potato and cauliflower curry.",
    ingredients: ["Potato", "Cauliflower", "Tomato", "Spices"],
    steps: [
      "Saute spices, add potatoes and cauliflower.",
      "Cook until tender with tomatoes.",
      "Garnish and serve with roti."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1601924912481-d7283ce1c7ff"
  },
  {
    title: "Chapati with Chicken Curry",
    description: "Soft chapatis paired with rich and spicy chicken curry.",
    ingredients: ["Wheat flour", "Chicken", "Onion", "Tomato"],
    steps: [
      "Make soft chapatis from dough.",
      "Prepare chicken curry and serve with chapatis."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1603052875759-f79a09d5f40c"
  },
  {
    title: "Vegetable Pulao",
    description: "Aromatic rice cooked with seasonal vegetables and whole spices.",
    ingredients: ["Basmati rice", "Vegetables", "Spices", "Ghee"],
    steps: [
      "Fry whole spices and vegetables.",
      "Add rice and water, cook until fluffy.",
      "Garnish with fried onions."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1621996346565-bb72593dcd19"
  },
  {
    title: "Egg Curry",
    description: "Boiled eggs simmered in a rich onion-tomato masala.",
    ingredients: ["Eggs", "Tomato", "Onion", "Spices"],
    steps: [
      "Boil eggs and make masala.",
      "Add eggs to gravy and simmer.",
      "Serve with rice or roti."
    ],
    category: "Lunch",
    image: "https://images.unsplash.com/photo-1617191518501-7f8e4f9d351b"
  },

  // ---------- SNACKS (10) ----------
  {
    title: "Samosa",
    description: "Crispy triangular pastry filled with spiced potatoes.",
    ingredients: ["Maida", "Potato", "Spices", "Oil"],
    steps: [
      "Prepare spiced potato filling.",
      "Stuff into pastry and deep fry till golden.",
      "Serve with chutney."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1589308078059-be1415e4266c"
  },
  {
    title: "Mirchi Bajji",
    description: "Large green chillies dipped in gram batter and deep fried.",
    ingredients: ["Green chilli", "Besan", "Spices", "Oil"],
    steps: [
      "Prepare besan batter.",
      "Stuff or coat chillies and deep fry.",
      "Serve hot with chutney."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1668236545114-813df75f1a4d"
  },
  {
    title: "Punugulu",
    description: "Crispy and fluffy fritters made from idli/dosa batter.",
    ingredients: ["Idli batter", "Onion", "Spices", "Oil"],
    steps: [
      "Mix batter with onions and spices.",
      "Deep fry spoonfuls until golden and crisp.",
      "Serve with chutney."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1668941374244-56e857c11472"
  },
  {
    title: "Onion Pakoda",
    description: "Crispy onion fritters tossed in seasoned gram-flour batter.",
    ingredients: ["Onion", "Besan", "Spices", "Oil"],
    steps: [
      "Mix sliced onions with besan and spices.",
      "Deep fry small portions until crisp.",
      "Serve with tea."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1617196033928-4e41e80e3c9b"
  },
  {
    title: "French Fries",
    description: "Crispy golden potato fries seasoned with salt.",
    ingredients: ["Potatoes", "Oil", "Salt"],
    steps: [
      "Cut potatoes into sticks and soak to remove starch.",
      "Double fry for crispiness.",
      "Season and serve hot."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1601924912481-d7283ce1c7ff"
  },
  {
    title: "Paneer Tikka",
    description: "Grilled paneer cubes marinated in spiced yogurt.",
    ingredients: ["Paneer", "Yogurt", "Spices", "Bell pepper"],
    steps: [
      "Marinate paneer and veggies in spiced yogurt.",
      "Grill or bake until charred.",
      "Serve with chutney."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f"
  },
  {
    title: "Vada Pav",
    description: "Maharashtrian street snack of spicy potato fritter in a bun.",
    ingredients: ["Potato", "Bread bun", "Spices", "Oil"],
    steps: [
      "Prepare spicy potato filling and batter.",
      "Fry potato vada and place in pav with chutneys.",
      "Serve immediately."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349"
  },
  {
    title: "Nachos with Salsa",
    description: "Crispy nachos topped with salsa, cheese and jalapenos.",
    ingredients: ["Tortilla chips", "Tomato salsa", "Cheese", "Jalapenos"],
    steps: [
      "Arrange chips and top with salsa and cheese.",
      "Bake until cheese melts.",
      "Serve hot with dips."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1601924638867-3ec4c18b7e60"
  },
  {
    title: "Donuts (Glazed)",
    description: "Soft fried donuts coated with sweet glaze.",
    ingredients: ["Flour", "Sugar", "Yeast", "Oil", "Glaze"],
    steps: [
      "Prepare dough and let rise.",
      "Shape and fry until golden.",
      "Dip in glaze and cool."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1603052875759-f79a09d5f40c"
  },
  {
    title: "Spring Rolls",
    description: "Crunchy vegetable spring rolls served with sweet chili sauce.",
    ingredients: ["Spring roll wrappers", "Veg filling", "Oil"],
    steps: [
      "Prepare stir-fried vegetable filling.",
      "Wrap in sheets and deep fry until crisp.",
      "Serve with chili sauce."
    ],
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1576402187875-4dd0c88f3c7c"
  },

  // ---------- DINNER (20) ----------
  {
    title: "Mutton Curry",
    description: "Slow-cooked mutton curry rich with spices and aroma.",
    ingredients: ["Mutton", "Onion", "Tomato", "Spices"],
    steps: [
      "Marinate mutton and sear.",
      "Cook with masala and simmer until tender.",
      "Serve with rice or roti."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1604908554042-dc2c5ddc17c3"
  },
  {
    title: "Butter Chicken",
    description: "Creamy tomato-based butter chicken with soft juicy pieces.",
    ingredients: ["Chicken", "Butter", "Tomato", "Cream"],
    steps: [
      "Marinate and grill chicken pieces.",
      "Prepare buttery tomato gravy and combine.",
      "Serve with naan or rice."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1603898037225-03ca5c70dbdf"
  },
  {
    title: "Pasta Alfredo",
    description: "Creamy Italian pasta tossed in a rich Alfredo sauce.",
    ingredients: ["Pasta", "Cream", "Butter", "Parmesan"],
    steps: [
      "Cook pasta al dente.",
      "Prepare Alfredo sauce and toss with pasta.",
      "Serve hot with parsley."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1589308078059-be1415e4266c"
  },
  {
    title: "Parotta with Salna",
    description: "Flaky layered parottas served with spicy salna gravy.",
    ingredients: ["Maida", "Oil", "Spices", "Gravy"],
    steps: [
      "Prepare flaky dough and cook parottas.",
      "Prepare salna and serve together.",
      "Enjoy hot."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1653971788139-2d6ce3dc48e5"
  },
  {
    title: "Ghee Rice with Curry",
    description: "Fragrant ghee rice perfect with spicy curry or gravy.",
    ingredients: ["Basmati rice", "Ghee", "Spices"],
    steps: [
      "Saute rice in ghee and cook with water and spices.",
      "Serve with curry on the side."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1621996346565-bb72593dcd19"
  },
  {
    title: "Chettinad Chicken",
    description: "Aromatic Chettinad-style chicken curry with roasted spices.",
    ingredients: ["Chicken", "Roasted spices", "Coconut"],
    steps: [
      "Roast and grind spices.",
      "Cook chicken with Chettinad masala till tender.",
      "Serve hot."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1607203314783-e67e85e72943"
  },
  {
    title: "Malabar Fish Curry",
    description: "Kerala-style fish curry cooked in coconut milk and spices.",
    ingredients: ["Fish", "Coconut milk", "Tamarind", "Spices"],
    steps: [
      "Prepare coconut and spice base.",
      "Add fish and cook gently in coconut milk.",
      "Serve with rice."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1604908812617-fffaf7cba1cc"
  },
  {
    title: "Sambar Rice (South Indian One-Pot)",
    description: "Rice cooked with sambar for a comforting one-pot meal.",
    ingredients: ["Rice", "Sambar", "Vegetables", "Tamarind"],
    steps: [
      "Prepare sambar and mix with cooked rice.",
      "Heat and serve with ghee."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1621996345332-5b0df345069f"
  },
  {
    title: "Chapati with Vegetable Kurma",
    description: "Soft chapatis paired with rich vegetable kurma.",
    ingredients: ["Wheat flour", "Vegetables", "Spices", "Coconut"],
    steps: [
      "Prepare chapatis and vegetable kurma.",
      "Serve hot together."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1588167100381-cc9e2aa9f96a"
  },
  {
    title: "Prawn Curry",
    description: "Spicy and tangy prawn curry with coconut flavors.",
    ingredients: ["Prawns", "Coconut", "Onion", "Spices"],
    steps: [
      "Saute masala and add prawns to simmer.",
      "Cook until prawns are tender and flavors meld."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1617191519314-44e07039e891"
  },
  {
    title: "Egg Fried Rice",
    description: "Quick fried rice tossed with eggs and spring vegetables.",
    ingredients: ["Rice", "Eggs", "Vegetables", "Soy sauce"],
    steps: [
      "Saute vegetables, scramble eggs.",
      "Add rice and sauce, toss well.",
      "Serve hot."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1623855246311-e39d34bd5834"
  },
  {
    title: "Burrito Bowl",
    description: "Mexican-style bowl with rice, beans, veggies and salsa.",
    ingredients: ["Rice", "Beans", "Vegetables", "Salsa"],
    steps: [
      "Assemble rice, beans and veggies in a bowl.",
      "Top with salsa and avocado.",
      "Serve fresh."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1601924582971-dc55a41e18b9"
  },
  {
    title: "Chicken 65",
    description: "Spicy deep-fried chicken popular as a starter and dinner item.",
    ingredients: ["Chicken", "Spices", "Yogurt"],
    steps: [
      "Marinate chicken and deep fry until crisp.",
      "Toss with curry leaves and spices."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1606149059549-6042dc43c59a"
  },
  {
    title: "Noodles (Stir-fry)",
    description: "Quick Chinese-style stir-fried noodles with veggies.",
    ingredients: ["Noodles", "Vegetables", "Soy sauce"],
    steps: [
      "Boil noodles and set aside.",
      "Stir-fry vegetables, add noodles and sauce.",
      "Toss and serve hot."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1623855246311-e39d34bd5834"
  },
  {
    title: "Paneer Butter Masala (Dinner Special)",
    description: "Creamy, rich paneer curry that works great as a main for dinner.",
    ingredients: ["Paneer", "Tomato", "Butter", "Cream"],
    steps: [
      "Prepare smooth tomato base and add paneer.",
      "Finish with butter and cream."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1601924638867-3ec4c18b7e60"
  },
  {
    title: "Schezwan Fried Rice",
    description: "Fiery Indo-Chinese rice tossed with schezwan sauce and veggies.",
    ingredients: ["Rice", "Vegetables", "Schezwan sauce"],
    steps: [
      "Stir-fry veggies and rice with schezwan sauce.",
      "Serve hot as a spicy dinner."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1601924912481-d7283ce1c7ff"
  },
  {
    title: "Kebab Platter",
    description: "Assorted kebabs served with naan and salad.",
    ingredients: ["Meat/Paneer", "Spices", "Skewers"],
    steps: [
      "Marinate and grill kebabs.",
      "Serve with naan and chutney."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1542444592-0d9bd241f40f"
  },
  {
    title: "Khichdi (Comfort Dinner)",
    description: "Light, wholesome mixture of rice and lentils for a comforting meal.",
    ingredients: ["Rice", "Moong dal", "Spices"],
    steps: [
      "Cook rice and moong with spices until soft.",
      "Serve warm with ghee."
    ],
    category: "Dinner",
    image: "https://images.unsplash.com/photo-1633527788919-f4b16c39728c"
  }
];

async function seed() {
  await connect();
  try {
    await Recipe.deleteMany({});
    await Recipe.insertMany(recipes);
    console.log(`${recipes.length} Recipes Added Successfully with Unsplash images!`);
  } catch (err) {
    console.error("Seed Error:", err);
  } finally {
    mongoose.disconnect();
  }
}

seed();


