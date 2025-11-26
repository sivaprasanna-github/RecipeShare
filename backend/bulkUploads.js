// bulkUploads.js
const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const Recipe = require("./models/recipe");

// Folder containing your local images
const folderPath = path.join(__dirname, "uploads");

async function bulkUpload() {
  const files = fs.readdirSync(folderPath);
  console.log(`Found ${files.length} images.\n`);

  for (const file of files) {
    const localPath = path.join(folderPath, file);

    // Extract title from file name (remove extension)
    let title = file.split(".")[0].trim();

    try {
      // Upload image to Cloudinary
      const result = await cloudinary.uploader.upload(localPath, {
        folder: "recipes",
      });

      // Convert hyphens "-" to spaces " " for matching DB titles
      const searchTitle = title.replace(/-/g, " ");

      // Update recipe with regex matching
      const updated = await Recipe.updateOne(
        { title: new RegExp(`^${searchTitle}$`, "i") },
        { image: result.secure_url }
      );

      if (updated.modifiedCount > 0) {
        console.log(`✔ Updated Image for: ${searchTitle}`);
      } else {
        console.log(`⚠ No match found for: ${searchTitle}`);
      }

    } catch (error) {
      console.log(`❌ Failed: ${file}, Error: ${error.message}`);
    }
  }

  console.log("\n🎉 BULK UPLOAD COMPLETED!");
  process.exit();
}

bulkUpload();
