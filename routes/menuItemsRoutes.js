const express = require('express');
const router = express.Router();
const MenuItem = require('./../models/MenuItem');


//* get method to get the menu items from the database
router.get('/',async(req,res)=>{
    try {
        const menuData = await MenuItem.find({});
        console.log('Menu items data fetched successfully');
        res.status(200).json(menuData);
    } 
    catch (error) {
        console.log('Error fetching menu items:', error);
        res.status(500).json({error:'Internal server error'});
    }
})

//* post method to create a new menu items
router.post('/',async(req,res)=>{
    try {
        const data = req.body;
        const newMenuItem = new MenuItem(data);

        const response = await newMenuItem.save();
        console.log('Menu item saved successfully');
        res.status(201).json(response);
    } 
    catch (error) {
        console.log('Error saving menu item:', error);
        res.status(500).json({error:'Internal server error'});
    }
})

//^ parameterized get method 
router.get('/:tasteType',async(req,res)=>{
    try{
        const tasteType = req.params.tasteType;

        if(tasteType === 'spicy' || tasteType === 'sweet' || tasteType === 'sour' || tasteType === 'salty' || tasteType === 'bitter'){
            const response = await MenuItem.find({taste:tasteType});
            console.log(`Menu items with taste type ${tasteType} fetched successfully`);
            res.status(200).json(response);
        }else{
            res.status(404).json({'invalid taste type':'taste type should be spicy, sweet, sour, salty or bitter only'});
        }
    } 
    catch(error) {
        console.log('Error fetching menu by taste type:', error);
        res.status(500).json({error:'Internal server error'});  
    }
})

module.exports = router;