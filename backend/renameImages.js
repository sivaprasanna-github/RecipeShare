const fs = require("fs");
const path = require("path");

const folder = path.join(__dirname, "uploads");

const files = fs.readdirSync(folder);

files.forEach((file) => {
  const ext = path.extname(file).toLowerCase();
  const base = path.basename(file, ext);

  // Rename only if NOT .jpg
  if (ext !== ".jpg") {
    const newName = base + ".jpg";
    fs.renameSync(path.join(folder, file), path.join(folder, newName));
    console.log(`Renamed: ${file} → ${newName}`);
  }
});
