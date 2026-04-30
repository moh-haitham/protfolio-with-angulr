const mongoose =require('mongoose');
const express = require('express');
const router = express.Router();

const homeSchema = new mongoose.Schema({

title_home:String,
p_home:String,
btn_Service:String,
btn_About:String,

})
const home = mongoose.model('home',homeSchema);
/******** */
//cred operation 
router.post('/add-home/', async (req,res)=>{
try{
const {title_home,p_home,btn_Service,btn_About} = req.body;
const myHome = new home({title_home,p_home,btn_Service,btn_About});
const newHome =  await myHome.save();
res.status(201).json(newHome);
}catch(err){
    res.status(500).json({error:err.message});
}

})

router.get('/get-home/', async (req,res)=>{
try{
    const myHome = await home.find() ;
res.status(200).json(myHome);

}catch(err){
    res.status(500).json({error:err.message});
}

})
router.put('/edite-home/:id',async (req,res)=>{
    try{
 const {title_home,p_home,btn_Service,btn_About} = req.body;
const myHome = await home.findByIdAndUpdate(req.params.id,{title_home:title_home,
    p_home:p_home,
    btn_Service:btn_Service,
    btn_About:btn_About},{new:true});
res.status(200).json(myHome);
    }
    catch(err){
        res.status(500).json({error:err.message});
    }


})

router.delete('/delete-home/:id', async(req,res)=>{
    try{
const myHome = await home.findByIdAndDelete(req.params.id);
res.status(203).json(myHome);
    }catch(err){
        res.status(500).json({error:err.message});
    }



})





























module.exports = {router , home};