const fs = require('fs');
const Jimp = require('jimp');
const path = require('path');

async function generateSvg(imagePath, outputPath) {
  try {
    const image = await Jimp.read(imagePath);
    
    // Resize to a small grid, e.g., 60 columns
    const columns = 60;
    const ratio = image.bitmap.height / image.bitmap.width;
    const rows = Math.round(columns * ratio * 0.5); // 0.5 because font aspect ratio is roughly 2:1 (height:width)
    
    image.resize(columns, rows);
    image.grayscale();
    
    const density = "Ñ@#W$9876543210?!abc;:+=-,._ ".split("");
    
    let svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${columns * 10} ${rows * 20}" width="100%" height="100%">
      <rect width="100%" height="100%" fill="transparent" />
      <style>
        .ascii-text { font-family: monospace; font-size: 20px; fill: currentColor; }
      </style>
      <g class="ascii-text">
    `;
    
    for (let y = 0; y < rows; y++) {
      let rowChars = "";
      for (let x = 0; x < columns; x++) {
        const hex = image.getPixelColor(x, y);
        const rgb = Jimp.intToRGBA(hex);
        // Average brightness
        const avg = (rgb.r + rgb.g + rgb.b) / 3;
        
        // Map brightness to character (darker pixel -> denser char)
        // Density string goes from dense to light. So lower avg = lower index.
        const charIndex = Math.floor((avg / 255) * (density.length - 1));
        const c = density[charIndex];
        
        // Use XML entities for special chars
        let safeChar = c;
        if (c === '<') safeChar = '&lt;';
        if (c === '>') safeChar = '&gt;';
        if (c === '&') safeChar = '&amp;';
        if (c === ' ') safeChar = '&#160;'; // non-breaking space
        
        rowChars += safeChar;
      }
      svgContent += `    <text x="0" y="${(y + 1) * 20}" xml:space="preserve">${rowChars}</text>\n`;
    }
    
    svgContent += `  </g>\n</svg>`;
    
    fs.writeFileSync(outputPath, svgContent);
    console.log(`SVG generated at: ${outputPath}`);
    
  } catch (err) {
    console.error("Error generating SVG:", err);
  }
}

// Download a placeholder if no image provided
const inputArg = process.argv[2] || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=512&auto=format&fit=crop";
const outputArg = process.argv[3] || path.join(__dirname, '..', 'src', 'assets', 'portrait.svg');

// Ensure assets dir exists
const assetsDir = path.join(__dirname, '..', 'src', 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

generateSvg(inputArg, outputArg);
