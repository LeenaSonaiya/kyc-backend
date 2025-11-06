const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const sequelize = require("./utills/database");
const { User, Kyc } = require("./models");
const bcrypt = require("bcryptjs");
const cors=require("cors")
const app = express();
const path = require("path");
const authRoutes= require("./routes/auth.routes")
const adminRoutes= require("./routes/admin.routes")
const kycRoutes=require("./routes/kyc.routes")

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.get("/", (req, res) => {
  res.send("hello");
});

app.use("/uploads", express.static(path.join(__dirname, process.env.UPLOAD_DIR || "uploads")));
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/kyc", kycRoutes);

sequelize.sync({ alter  : true }).then(() => {
  console.log("tables syncronized");
});




// const seedAdmin = async () => {
//   const exists = await User.findOne({ where: { email: "admin@local.com" } });
//   if (!exists) {
//     const hashed = await bcrypt.hash("Admin123!", 10);
//     await User.create({
//       userName: "Admin",
//       email: "admin@yopmail.com",
//       password: hashed,
//       role: "admin",
//     });
//     console.log("Admin seeded");
//   }
// };
// seedAdmin();

app.listen(process.env.PORT, () => {
  console.log("servert is running", process.env.PORT);
});
