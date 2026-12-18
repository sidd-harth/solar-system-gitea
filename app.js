const path = require('path');
const fs = require('fs')
const express = require('express');
const OS = require('os');
const bodyParser = require('body-parser');
const mongoose = require("mongoose");
const app = express();
const cors = require('cors')
const serverless = require('serverless-http')


app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '/')));
app.use(cors())

// mongoose.connect('mongodb+srv://supercluster.d83jj.mongodb.net/superData', {
//     user: 'superuser',
//     pass: 'SuperPassword',
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// }, function(err) {
//     if (err) {
//         console.log("error!! " + err)
//     } else {
//       //  console.log("MongoDB Connection Successful")
//     }
// })


mongoose.connect(process.env.MONGO_URI, {
    user: process.env.MONGO_USERNAME,
    pass: process.env.MONGO_PASSWORD
})
.then(() => {
    console.log("MongoDB Connection Successful");
})
.catch((err) => {
    console.log("error!! " + err);
});


var Schema = mongoose.Schema;

var dataSchema = new Schema({
    name: String,
    id: Number,
    description: String,
    image: String,
    velocity: String,
    distance: String
});
var planetModel = mongoose.model('planets', dataSchema);



// app.post('/planet',   function(req, res) {
//    // console.log("Received Planet ID " + req.body.id)
//     planetModel.findOne({
//         id: req.body.id
//     }, function(err, planetData) {
//         if (err) {
//             alert("Ooops, We only have 9 planets and a sun. Select a number from 0 - 9")
//             res.send("Error in Planet Data")
//         } else {
//             res.send(planetData);
//         }
//     })
// })

app.post('/planet', function(req, res) {
    planetModel.findOne({ id: req.body.id })
        .then((planetData) => {
            if (!planetData) {
                res.status(404).send("Ooops, We only have 9 planets and a sun. Select a number from 0 - 9");
            } else {
                res.send(planetData);
            }
        })
        .catch((err) => {
            res.status(500).send("Error in Planet Data");
        });
});

app.get('/',   async (req, res) => {
    res.sendFile(path.join(__dirname, '/', 'index.html'));
});

app.get('/api-docs', (req, res) => {
    fs.readFile('oas.json', 'utf8', (err, data) => {
      if (err) {
        console.error('Error reading file:', err);
        res.status(500).send('Error reading file');
      } else {
        res.json(JSON.parse(data));
      }
    });
  });
  
app.get('/os',   function(req, res) {
    res.setHeader('Content-Type', 'application/json');
    res.send({
        "os": OS.hostname(),
        "env": process.env.NODE_ENV
    });
})

app.get('/live',   function(req, res) {
    res.setHeader('Content-Type', 'application/json');
    res.send({
        "status": "live"
    });
})

app.get('/ready',   function(req, res) {
    res.setHeader('Content-Type', 'application/json');
    res.send({
        "status": "ready"
    });
})

const PORT = process.env.PORT || 3001; app.listen(PORT, () => { console.log("Server successfully running on port - " +3001); })
module.exports = app;

//module.exports.handler = serverless(app)
