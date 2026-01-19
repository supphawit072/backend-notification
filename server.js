const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const tokenModule = require("./routes/token");
const carwashRoutes = require("./routes/carwash");

app.use("/api", tokenModule.router);
app.use("/api", carwashRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

module.exports.tokenStore = tokenModule.tokenStore;
