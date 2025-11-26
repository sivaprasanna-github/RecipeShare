// SeedLocalImages.js
require("dotenv").config();
const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Recipe = require("./models/recipe");

// Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected\n");
  } catch (err) {
    console.log("MongoDB Error:", err);
    process.exit(1);
  }
}

const uploadsDir = path.join(__dirname, "uploads");

async function seedImages() {
  await connectDB();

  const files = fs.readdirSync(uploadsDir);
  console.log(`Found ${files.length} images.\n`);

  for (const file of files) {
    const localPath = path.join(uploadsDir, file);

    let rawName = file.replace(path.extname(file), "");
    let formattedName = rawName
      .replace(/[-_]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    try {
      // Upload image
      const upload = await cloudinary.uploader.upload(localPath, {
        folder: "recipes",
      });

      // RELAXED MATCHING
      const updated = await Recipe.updateOne(
        {
          title: new RegExp(formattedName.replace(/ +/g, ".*"), "i"),
        },
        { image: upload.secure_url }
      );

      if (updated.modifiedCount > 0) {
        console.log(`✔ Updated Image: ${formattedName}`);
      } else {
        console.log(`⚠ No match found for: ${formattedName}`);
      }
    } catch (err) {
      console.log(`❌ Failed for ${file}:`, err.message);
    }
  }

  console.log("\n🎉 IMAGE SYNC COMPLETE!");
  mongoose.connection.close();
}

seedImages();





