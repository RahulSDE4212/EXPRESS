const express = require("express");

const app = express();

let noOfRequest = 0;

function logRequest(req, res, next){
    // console.log(req.method);
    // console.log(req.url);
    // console.log(Date.now());
    const fullUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;

    const timestamp = new Date().toLocaleString("en-GB", {
        timeZone: "Asia/Kolkata",
        hour12: false
    });

    console.log(
        `Method: ${req.method}, URL: ${fullUrl}, Timestamp: ${timestamp}`
    );

    next();
}

function countRequest(req, res, next) {
    noOfRequest++;
    next();
}

app.use(logRequest);
app.use(countRequest);

app.get('/', (req, res) => {
    res.send("Aa gya tamashka dekhne");
})

app.get('/countRequest', (req, res) => {
    res.send(`The total no of request came to the server is ${noOfRequest}`);
})

app.listen(3000, () => {
    console.log("server started running at part 3000");
})