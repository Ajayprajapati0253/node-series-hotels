const express = require('express');
const router = express.Router();
const Person = require('./../models/Person');



// POST route to create a new person
//! 1. save the new person to the database {this is no longer supported rather than callback use async await or promises}
// router.post('/', (req,res) => {
//     const data = req.body; // assuming the request body contains the person data

//     // create a new person document using the mongoose model
//     const newPerson = new Person(data);

//     newPerson.save((error,savedPerson)=>{
//         if(error){
//             console.log('Error saving person:', error);
//             res.status(500).json({error:'Internal server error'});
//         }else{
//             console.log('data saved successfully');
//             res.status(200).json(savedPerson);
//         }
//     })
// })

//! 2. save the new person to the database {using async await}
router.post('/', async(req,res)=>{
    try{
        const data = req.body;

        // create a new person document using the mongoose model
        const newPerson = new Person(data);

        // save the person to the database
        const response = await newPerson.save();
        console.log('Person data saved successfully');
        res.status(201).json(response);

    }catch(error){
        console.log('Error saving person: ', error);
        res.status(500).json({error:'Internal server error'});
    }
})


// get method to get the persons from the database
router.get('/',async(req,res)=>{
    try {
        const data = await Person.find({});
        console.log('Persons data fetched successfully');
        res.status(200).json(data);
    }
    catch (error) {
        console.log('Error saving person: ', error);
        res.status(500).json({error:'Internal server error'});
    }
})


// & parameterized get request to get person by work type
router.get('/:workType', async (req,res)=>{
    try{
       const workType = req.params.workType ; // extract the work type from the url parameter
       if(workType === 'chef' || workType === 'waiter' || workType === 'manager'){
        const response = await Person.find({work:workType});
        console.log('response fetched');
        res.status(200).json(response);
       }else{
        res.status(404).json({'invalid work type':'work type should be chef, waiter or manager only'});
       }
    } 
    catch (error) {
        console.log('Error fetching persons by work type:', error);
        res.status(500).json({error:'Internal server error'});    
    }
})

//todo: put method to update person data by id
router.put('/:id', async(req,res)=>{
    try{
        const personId = req.params.id;
        const updatedPersonData = req.body;
        
        const response = await Person.findByIdAndUpdate(personId, updatedPersonData, {
            new:true,
            runValidators:true
        });

        if(!response){
            return res.status(404).json({error:'Person not found'});
        }
        console.log('Person data updated successfully');
        res.status(200).json(response);
    } 
    catch (error) {
        console.log('Error fetching persons by work type:', error);
        res.status(500).json({error:'Internal server error'});    
    }
}) 

//todo: delete method to delete person data by id
router.delete('/:id',async(req,res)=>{
    try{
        const personId = req.params.id;
        
        const response = await Person.findByIdAndDelete(personId);

        if(!response){
            return res.status(404).json({error:'Person not found'});
        }

        console.log('Person data deleted successfully');
        res.status(200).json({message:'Person deleted successfully'});
    } 
    catch (error) {
        console.log('Error fetching persons by work type:', error);
        res.status(500).json({error:'Internal server error'}); 
    }
})

module.exports = router;