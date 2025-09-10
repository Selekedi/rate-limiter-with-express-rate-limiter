const express = require("express")
const { rateLimit } = require("express-rate-limit")

const app = express()

const limiter = rateLimit({
    windowMs:15 * 60 * 1000,
    max:100,
    message:{error:"Too many requests, please try again later."}
})

app.use("/api/",limiter)

app.get("/api/test", (req, res) => {
    res.send("this route is rate-limited")
})

app.listen(3000,() => {
    console.log("listening on port 3000")
})