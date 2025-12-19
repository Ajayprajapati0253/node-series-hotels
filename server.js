const express = require('express');
const app = express();
const db = require('./db');

const bodyParser = require('body-parser');
app.use(bodyParser.json()); // req.body jake store kar rha hoga
//! middleware to parse json bodies (essential for modern api's)
app.use(express.json());


app.get('/',(req,res)=>{
    res.send('welcome to our hotel management api');
})


//todo : first routes and model or schema banaya tha
//&🙎🧑 import the router files for the person routes
const personRoutes = require('./routes/personRoutes');
//^ import the router files for the menu routes
const menuItemsRoutes = require('./routes/menuItemsRoutes');


//* use the routers
app.use('/person',personRoutes);
app.use('/menu',menuItemsRoutes);


app.listen(3000,()=>{
    console.log('server is running on port 3000');
});