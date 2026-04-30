const mongoose =require('mongoose');
const express = require('express');
const router = express.Router();

const servicesSchema = new mongoose.Schema({
name_project: String,
descrip_project:String,
icon_project:String,
}) 

//**************************************************** */

const workgallarySchema = new mongoose.Schema({
title_gal:String,
desc_gal:String,
icon_gal:String,
})

/******************************************************** */
const Serv = mongoose.model('Serv',servicesSchema);
const Gall = mongoose.model('Gall',workgallarySchema); 
const upload = require('./utilits/upload');
/*****************************************/
const uploadFields = upload.fields([
    {name:'icon_gal',maxCount:3},
        {name:'icon_project',maxCount:3}
    
])
//ser cread operation 
router.post('/serv-add',uploadFields, async (req,res)=>{
    try{
const {name_project,descrip_project} = req.body;
const icon_project = req.files['icon_project']?req.files['icon_project'][0].filename:null;
const myServ = new Serv({name_project,descrip_project,icon_project});

const newServ = await myServ.save();
res.status(201).json(newServ) 
    }catch(err){
        res.status(500).json({error:err.message});
    }


});
router.get('/serv-get',async (req,res)=>{
try{

const myServ = await Serv.find();
res.status(200).json(myServ);
}catch(err){

    res.status(500).json({error:err.message})
}
});


router.delete('/serv-delete/:id', async (req,res)=>{
    try{
const myServ = await Serv.findByIdAndDelete(req.params.id);
res.status(203).json(myServ);

    }
    catch(err){
        res.status(500).json({error:err.message})

    }
});
router.put('/serv-edite/:id', uploadFields,async (req,res)=>{
    try{
    const {name_project,descrip_project} = req.body;
    let updateData = {name_project,descrip_project};
    if(req.files){
    if(req.files['icon_project'])
        {
            updateData.icon_project=req.files['icon_project'][0].filename;
        }
}
    const myServ =await Serv.findByIdAndUpdate(req.params.id,
        updateData,{new:true})

res.status(203).json(myServ);
    }catch(err){
    res.status(500).json({error:err.message})
}


})





/*************************************************************************/
//gal cread operation
router.post('/gall-add',uploadFields, async (req,res)=>{
try{
const {title_gal,desc_gal} =req.body;
const icon_gal = req.files['icon_gal']?req.files['icon_gal'][0].filename:null;
const myGall = new Gall({title_gal,desc_gal,icon_gal});
const newGall = await myGall.save();
res.status(201).json(newGall); 
}catch(err){
res.status(500).json({error:err.message});
}

})
router.get('/gall-get',async(req,res)=>{
try{
    
const myGall = await Gall.find();
res.status(200).json(myGall);
}catch(err){
    res.status(500).json({error:err.message})
}
})
router.delete('/gall-delete/:id', async(req,res)=>{
    try{
    const myGall = await Gall.findByIdAndDelete(req.params.id);
    res.status(203).json(myGall);
    }catch(err){
        res.status(500).json({error:err.message});
    }

})

router.put('/gall-edite/:id',uploadFields, async (req,res)=>{
try{
    const {title_gal,desc_gal } = req.body;
    let updtedgalldata = {title_gal,desc_gal}; 
if(req.files){
    if(req.files['icon_gal'])
        {
            updtedgalldata.icon_gal=req.files['icon_gal'][0].filename;
        }
}
const myGal = await Gall.findByIdAndUpdate(req.params.id,updtedgalldata,{new:true})
res.status(203).json(myGal);
}catch(err){

    res.status(500).json({error:err.message});
}
})





module.exports = {router , Serv , Gall};