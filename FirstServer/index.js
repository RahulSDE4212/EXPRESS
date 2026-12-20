const express = require("express");

const app = express();

function calculateSum(n) {
    let sum = 0;

    for(let i = 0; i <= n; i++){
        sum += i;
    }

    return sum;
}

app.get('/', (req, res) => {
    const n = req.query.n;
    if(n === undefined){
        res.send("please give the value of n in query parameter");
    }
    res.write(`The sum of first ${n} number is ${calculateSum(n)}`);
    res.end();
})

app.listen(3000, () => {
    console.log("server is running at port 3000");
})