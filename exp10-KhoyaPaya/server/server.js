// Local server entry point. On Vercel, api/index.js is used instead.
const app = require("./app");

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`KhoyaPaya server running at http://localhost:${PORT}`);
});
