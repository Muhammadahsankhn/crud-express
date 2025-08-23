const express = require("express");
const app = express();
const cookieParser = require("cookie-parser")
const path = require("path")
const ownersRouter = require("./routes/ownersRouter")
const usersRouter = require("./routes/usersRouter")
const productsRouter = require("./routes/productsRouter")
// const expressSession = require("express-session");
// const flash = require("connect-flash")
// const productsRouter = require("./routes")

require("dotenv").config();


const db = require('./config/mongooseConnection')



app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static(path.join(__dirname, "public")))
app.use(cookieParser())
// app.use(
//     expressSession({
//         resave: false,
//         saveUninitialized: false,
//         secret: process.env.EXPRESS_SESSION_SECRET,
//     })
// );
// app.use(flash())



app.use("/owners", ownersRouter)
app.use("/users", usersRouter)
app.use("/products", productsRouter)



app.listen(3000, () =>{
    console.log("connected");
})