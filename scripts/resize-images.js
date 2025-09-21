import sharp from "sharp";
import fs from "fs";
import path from "path";

const inputDir = "src/assets";
const outputDir = "public/assets-optimized"; // готовые картинки сложим сюда
const targetWidth = 1200; // макс ширина

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(file => {
        const filepath = path.join(dir, file);
        if (fs.statSync(filepath).isDirectory()) {
            walkDir(filepath, callback);
        } else {
            callback(filepath);
        }
    });
}

fs.mkdirSync(outputDir, { recursive: true });

walkDir(inputDir, (file) => {
    const ext = path.extname(file).toLowerCase();
    if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) return;

    const relative = path.relative(inputDir, file);
    const outPath = path.join(outputDir, relative);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });

    sharp(file)
        .resize({ width: targetWidth, withoutEnlargement: true })
        .toFile(outPath)
        .then(() => console.log(`✅ ${file} → ${outPath}`))
        .catch(err => console.error(`❌ ${file}:`, err));
});