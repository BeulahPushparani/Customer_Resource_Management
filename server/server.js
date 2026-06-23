require("dotenv").config();

const express = require("express");
const cors = require("cors");
const customerRoutes =
require("./routes/customerRoutes");

const connectDB =
require("./config/db");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

// Auth Routes
app.use(
"/api/auth",
require("./routes/authRoutes")
);

// Dashboard Routes
app.use(
"/api/dashboard",
require("./routes/dashboardRoutes")
);


app.use(
"/api/customers",
require("./routes/customerRoutes")
);
app.use(
"/api/leads",
require("./routes/leadRoutes")
);

app.listen(
process.env.PORT,
()=>{
console.log(
"Server Running"
);
}
);