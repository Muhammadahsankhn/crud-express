const express = require("express");
const app = express();
const cookieParser = require("cookie-parser")

app.set("view engine", "ejs")
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.get("/", (req, res) => {
    res.send("Hello")
})


app.listen(3000)