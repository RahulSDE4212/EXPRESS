const express = require("express");

const app = express();

app.use(function (req, res, next) {
    // req.name = "Rahul";
    // console.log("request received");
    // next();

    res.json({
        message: "you are not allowed to enter"
    })
})

app.get('/sum', function (req, res)  {
    console.log(req.name);
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);

    res.json({
        ans : a + b
    })
})

app.listen(3000, () => {
    console.log("server started at 3000");
})