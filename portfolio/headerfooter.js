const mongoose =require('mongoose');
const express = require('express');
const router = express.Router();

const headerfooterscheema = new mongoose.Schema({
icon_header:String,
btn_header:String,
P_footer:String,
})


const headerfooter = mongoose.model('HeaderFooter', headerfooterscheema);
/************************************************************/
//cred operation
router.post('/headerfooter-create', async (req,res)=>{
try{
const {icon_header,btn_header,P_footer} = req.body;
const myHeaderFooter = new headerfooter({icon_header,btn_header,P_footer});
const newHeaderFooter = await myHeaderFooter.save();
res.status(201).json(newHeaderFooter);
}catch(err){
    res.status(500).json({error:err.message});
}
})



router.get('/headerfooter-get', async (req,res)=>{
try{
const myHeaderFooter = await headerfooter.find();
res.status(200).json(myHeaderFooter);
}catch(err){
    res.status(500).json({error:err.message});
}       
})
router.put('/headerfooter-edite/:id', async (req,res)=>{
try{
const {icon_header,btn_header,P_footer} = req.body;
const myHeaderFooter = await headerfooter.findByIdAndUpdate(req.params.id,{icon_header:icon_header,btn_header:btn_header,P_footer:P_footer},{new:true});
res.status(200).json(myHeaderFooter);
}catch(err){
    res.status(500).json({error:err.message});
}
})
router.delete('/headerfooter-delete/:id', async (req,res)=>{
try{
const myHeaderFooter = await headerfooter.findByIdAndDelete(req.params.id);
res.status(203).json(myHeaderFooter);
}catch(err){
    res.status(500).json({error:err.message});
}
})





































module.exports = {router,  headerfooter}