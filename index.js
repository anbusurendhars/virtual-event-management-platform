import app from "./src/app.js";

process.env.JWT_SECRET = "supersecretkey";

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});
