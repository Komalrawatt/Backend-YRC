require("dotenv").config();
const express = require('express')
const cors= require("cors")
const app = express();
const volunteerRoutes = require("./routes/Volunteer")
const contactRoutes = require("./routes/Contact")
const connectWithDb= require("./config/database")
app.use(cors())

app.use(express.json())
app.use("/api/v1", volunteerRoutes);
app.use("/api/v1", contactRoutes);

const PORT = process.env.PORT || 3000;

connectWithDb();

app.listen(PORT, ()=>{
    console.log(`App is started at Port no ${PORT}`);
})

app.get("/",(req,res)=>{
res.send(`<h1>This is my Home Page</h1>`);

})