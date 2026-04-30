const mongoose =require('mongoose');
const express = require('express');
const router = express.Router();


const aboutSchema = new mongoose.Schema({
icon_about:String,
title_about:String,
p_about:String,
});
const FounderSchema = new mongoose.Schema({
     name_creater:String,
    icon_creater:String,
    title_creater:String,
})  

//ده بخليه يقرا المكان اللي هيخزن فيه الصور اللي هرفعها 
const upload = require('./utilits/upload')

const about = mongoose.model('about',aboutSchema);
const founder = mongoose.model('founder',FounderSchema );
/*********************************************/
// عملت ده علشان عندي كا ملف باسم مختلف فالbody فاقدر ادله علي المكان صح علشان ميحصلش ايرور
const uploadFields = upload.fields([
    //ديه بتحدد اسمها اللي هيتدور عليه و عدد الصور المسموح بيها
{name:'icon_creater' , maxCount:1},
{name: 'icon_about' , maxCount:1 }
]);

router.post('/post-about',uploadFields, async (req,res)=>{
try{

const {title_about,p_about } =req.body;
//ده معناه انوا بيتاكد ان فيه صورة اترفعت ولا لا لو اترفعت يحطها فالفايل لو لا يخلي قيمه الفايل ب nullعلشان ميوقعش الكود 
const icon_about =req.files['icon_about']?req.files['icon_about'][0].filename :null ;
const myabout =new about({title_about,p_about,icon_about});
const newabout = await myabout.save();
res.status(201).json(newabout);

}
catch(err){
    res.status(500).json({error:err.message})

}
})
router.get('/get-about', async (req,res)=>{
try{
const myabout = await about.find();
res.status(200).json(myabout);
 }
    catch(err){
        res.status(500).json({error:err.message})
    }


})

router.put('/put-about/:id',uploadFields ,async (req,res)=>{
    try{

const {title_about,p_about}=req.body;
let updateDate = {
    title_about,p_about

};
if (req.files){
    //بيقول لو رافع صورة للفايل ده يروح  يغيرها 
    if (req.files['icon_about'] ){
        updateDate.icon_about = req.files['icon_about'][0].filename;
    }
   
}
//كتبت الكود هنا علشان لو فيه حاجه مش رافع صورة جديده و كاتب كلام يتنفذ بردوا 
 const myabout =await about.findByIdAndUpdate(req.params.id,updateDate,{new:true});
    if(!myabout){
        return res.status(404).json({message:"not found"})
    }
res.status(200).json(myabout);
    }catch(err){
        res.status(500).json({error:err.message})
    }

});
router.delete('/delete-about/:id',async (req,res)=>{
try{
    const myabout = await about.findByIdAndDelete(req.params.id);
    res.status(203).json(myabout)

}catch(err){

    res.status(500).json({error:err.message})
}




})
//****************************************************************************************

router.post('/post-founder',uploadFields, async (req,res)=>{
try{

const {name_creater,title_creater } =req.body;
//ده معناه انوا بيتاكد ان فيه صورة اترفعت ولا لا لو اترفعت يحطها فالفايل لو لا يخلي قيمه الفايل ب nullعلشان ميوقعش الكود 
const icon_creater = req.files['icon_creater']?req.files['icon_creater'][0].filename:null;
const myFounder =new founder({name_creater,title_creater ,icon_creater});
const newFounder = await myFounder.save();
res.status(201).json(newFounder);

}
catch(err){
    res.status(500).json({error:err.message})

}
})
router.get('/get-founder', async (req,res)=>{
try{
const myFounder = await founder.find();
res.status(200).json(myFounder);
 }
    catch(err){
        res.status(500).json({error:err.message})
    }


})

router.put('/put-founder/:id',uploadFields ,async (req,res)=>{
    try{

const {name_creater,title_creater}=req.body;
let updateDate = {
    name_creater,title_creater

};
if (req.files){
    //بيقول لو رافع صورة للفايل ده يروح  يغيرها 
    
    if (req.files['icon_creater'] ){
        updateDate.icon_creater = req.files['icon_creater'][0].filename;
    }
   
    

}
//كتبت الكود هنا علشان لو فيه حاجه مش رافع صورة جديده و كاتب كلام يتنفذ بردوا 
 const myFounder =await founder.findByIdAndUpdate(req.params.id,updateDate,{new:true});
    if(!myFounder){
        return res.status(404).json({message:"not found"})
    }
res.status(200).json(myFounder);
    }catch(err){
        res.status(500).json({error:err.message})
    }

});
router.delete('/delete-founder/:id',async (req,res)=>{
try{
    const myFounder = await founder.findByIdAndDelete(req.params.id);
    res.status(203).json(myFounder)

}catch(err){

    res.status(500).json({error:err.message})
}

})


























module.exports = {router , about ,founder };
//عملتها كده هنا علشان ديه طريقه احترافيه و علشان لو احتجتها فملف تاني تبقي اسهل و more flexable
