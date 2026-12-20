const express = require("express");

const app = express();

app.use(express.json());

var users = [{
    name: "john",
    kidneys: [{
        healthy: false
    }, {
        healthy: true
    }]
}]


function healthyKidneyCount(){
    let healthyKidney = 0;

    for(let i = 0; i < users[0].kidneys.length; i++){
        if(users[0].kidneys[i].healthy){
            healthyKidney++;
        }
    }

    return healthyKidney;
}

app.get('/', (req, res) => {
    let kidneyCount = users[0].kidneys.length;

    let healthyKidney = healthyKidneyCount();

    let unhealthyKidney = kidneyCount - healthyKidney;

    res.json({
        kidneyCount,
        healthyKidney,
        unhealthyKidney
    })
})

app.post('/',(req, res) => {
    console.log("This is request body", req.body);
    var newKidney = {
        healthy: req.body.isHealthy,
    }

    users[0].kidneys.push(newKidney);
    res.send({
        status: 200,
        message: "successful"
    })
})

app.put('/', (req, res) => {
    const healthyKidney = healthyKidneyCount();

    const unhealthyKidney = users[0].kidneys.length - healthyKidney;

    if(unhealthyKidney === 0){
        res.send({
            status: 400,
            message: "all kidneys are healthy"
        })
    }
    else {
        var kidneyArray = [];

        for(let i = 0; i < users[0].kidneys.length; i++){
            if(users[0].kidneys[i].healthy){
                kidneyArray.push(users[0].kidneys[i]);
            }
            else{
                kidneyArray.push({
                    healthy: true
                })
            }
        }

        users[0].kidneys = kidneyArray;

        res.send({
            status: 200,
            message: "successful"
        })
    }
})

app.delete('/', (req, res) => {
    if(users[0].kidneys.length === 0){
        res.send({
            "status": 400,
            "message": "no kidney available to delete"
        })
    }
    else {
        let kidneyArray = [];

        users[0].kidneys = kidneyArray;

        res.send({
            status: 200,
            message: "successful"
        })
    }
})

app.listen(3000, () => {
    console.log("server is running at port 3000");
})