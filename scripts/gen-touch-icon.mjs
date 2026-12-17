import sharp from "sharp";

const src = "src/assets/images/logo.png";

// apple-touch-icon: 180x180 with slight padding inside a black square
await sharp({
  create: { width: 180, height: 180, channels: 4, background: "#000000" },
})
  .composite([
    {
      input: await sharp(src).resize(160, 160, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(),
      gravity: "centre",
    },
  ])
  .png()
  .toFile("public/apple-touch-icon.png");
console.log("Generated public/apple-touch-icon.png");

// favicon-192x192.png: Google Search shows favicons from a square icon that is a multiple of 48px
await sharp({
  create: { width: 192, height: 192, channels: 4, background: "#000000" },
})
  .composite([
    {
      input: await sharp(src).resize(168, 168, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer(),
      gravity: "centre",
    },
  ])
  .png()
  .toFile("public/favicon-192x192.png");
console.log("Generated public/favicon-192x192.png");
