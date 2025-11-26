import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // ⭐ Regular Categories
  const categories = [
    {
      name: "Breakfast",
      img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352",
    },
    {
      name: "Lunch",
      img: "https://images.unsplash.com/photo-1525755662778-989d0524087e",
    },
    {
      name: "Snacks",
      img: "https://mir-s3-cdn-cf.behance.net/projects/404/7e73fa188861731.65a29359d6fe0.png",
    },
    {
      name: "Dinner",
      img: "https://nearmefoods.com/wp-content/uploads/2023/01/golden-corral-near-me.jpg",
    },
  ];

  // ⭐ Featured Categories (New)
  const featuredList = [
    {
      img: "https://mariasmenu.com/wp-content/uploads/mm-north-indian-recipes.png",
      title: "North Indian Recipes",
      category: "North Indian",
      desc: "Explore our most delicious trending recipes.",
    },
    {
      img: "https://vegecravings.com/wp-content/uploads/2018/02/South-Indian-Recipes-List.jpg",
      title: "South Indian Recipes",
      category: "South Indian",
      desc: "Explore our most delicious trending recipes.",
    },
    {
      img: "https://logowik.com/content/uploads/images/allrecipes5304.logowik.com.webp",
      title: "Top Featured Recipes",
      category: "Featured",
      desc: "Explore our most delicious trending recipes.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">

      {/* ⭐ HERO BANNER */}
      <div className="relative w-full h-[380px]">
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          className="w-full h-full object-cover brightness-75"
          alt="food-banner"
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl md:text-5xl font-extrabold drop-shadow-xl text-center"
          >
            Discover Delicious Recipes
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-3 text-lg md:text-xl"
          >
            Cook, Share & Enjoy your favorite dishes!
          </motion.p>

          {/* ⭐ Search Box */}
          <div className="mt-6 w-full max-w-lg">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  navigate(`/recipes?search=${search}`);
                }
              }}
              placeholder="Search Recipes..."
              className="w-full p-3 rounded-xl shadow-lg text-black outline-none"
            />
          </div>
        </div>
      </div>

      {/* ⭐ BASIC CATEGORIES */}
      <div className="mt-10 px-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
          Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-4">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white dark:bg-gray-800 shadow-md rounded-xl overflow-hidden cursor-pointer"
              onClick={() => navigate(`/recipes?category=${cat.name}`)}
            >
              <img src={cat.img} className="h-28 w-full object-cover" alt={cat.name} />
              <p className="text-center py-2 font-semibold dark:text-gray-200">
                {cat.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ⭐ FEATURED RECIPE TYPES */}
      <div className="mt-12 px-6 pb-10">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
          Types of Recipes
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {featuredList.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
            >
              <img src={item.img} className="w-full h-40 object-cover" alt="featured" />

              <div className="p-4">
                <h3 className="font-bold text-lg dark:text-white">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                  {item.desc}
                </p>

                {/* ⭐ FIXED FILTER LINK */}
                <Link
                  to={`/recipes?category=${encodeURIComponent(item.category)}`}
                  className="text-blue-600 dark:text-blue-400 font-semibold mt-3 inline-block"
                >
                  View Recipes →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

    </div>
  );
}



