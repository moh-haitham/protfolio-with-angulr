const mongoose =require('mongoose');
const express = require('express');
const router = express.Router();

const serviceSchema = new mongoose.Schema({
name_cont:{
    type:String,
    required:true, //معناها بخليها لازم يكتب الاسم بعمل validation
    uppercase:true,
    minlength:3,
},
email_cont:{
    type:String,
    required:true,
    trim:true,  
    lowercase:true, 
    match:[/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,'please fill a valid email address']
}, 
serv_cont:String,
mess_cont:String,
});
/*************************************************** */
const basicsSchema = new mongoose.Schema({
 title_bs:String,
p_bs:String,
lc_bs:String,
email_bs:{
type:String,
    required:true,
    unique:true, 
    trim:true,  
    lowercase:true, 
    match:/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/

},
ph_bs:Number, 
fb_bs:String,
tw_bs:String,
in_bs:String, 
Li_bs:String, 

});
/************************************************************************ */
const Contact = mongoose.model('contact',serviceSchema);
const  Basics = mongoose.model('basics',basicsSchema);
/****************************************************************************** */
/**contact cred opreation*/
router.post('/add-contact',async (req,res)=>{
    try{
const {name_cont,email_cont,serv_cont,mess_cont} = req.body;
const myContact = new Contact({name_cont,email_cont,serv_cont,mess_cont});
const newContact = await myContact.save();

res.status(201).json(newContact);
    }
    catch(err){
        res.status(500).json({error:err.message})
    }


})

router.get('/show-contact', async (req,res)=>{
try{
const myContact = await  Contact.find();
res.status(200).json(myContact);
}catch(err){

    res.status(500).json({error:err.message})
}
})


router.delete('/delete-contact/:id', async (req,res)=>{
try{
    const myContact = await Contact.findByIdAndDelete(req.params.id);
    res.status(203).json(myContact);
}
catch(err){

    res.status(500).json(myContact);
}
})



router.put('/edite-contact/:id', async(req,res)=>{
try{
   //لام استخرج الداتا الاول 
    const {name_cont,email_cont,serv_cont,mess_cont} =req.body;
//بعدين استخدمهم فالobject  لو عكستهم هيطلع ايرور 
     let updateContact = {name_cont,email_cont,serv_cont,mess_cont}
const myContact = await Contact.findByIdAndUpdate(req.params.id,updateContact,{new :true});
res.status(200).json(myContact);
}
catch(err){
    res.status(500).json({error:err.message})
}



})


/***Basics cred operation*/
router.post('/add-basics', async (req,res)=>{
try{
const {title_bs,lc_bs,p_bs,email_bs,ph_bs,fb_bs,in_bs,tw_bs,Li_bs} = req.body;
 const myBasics = new Basics({title_bs,lc_bs,p_bs,email_bs,ph_bs,fb_bs,in_bs,tw_bs,Li_bs});
const newBasics = await myBasics.save();
res.status(201).json(newBasics);
}
catch(err){
    res.status(500).json({error:err.message});
    
}
})
router.get('/get-basics',async (req,res)=>{
try{
const myBasics = await Basics.find()
res.status(200).json(myBasics);


}catch(err){

    res.status(500).json({error:err.message})
}
})



    router.delete('/delete-basics/:id',async (req,res)=>{
    try{
    const myBasics = await Basics.findByIdAndDelete(req.params.id) ;
    res.status(203).json(myBasics);
    }
    catch(err){

        res.status(500).json({error:err.message})
    }
    })


    router.put('/edite-basics/:id', async (req,res)=>{
try{
const {title_bs,lc_bs,p_bs,email_bs,ph_bs,fb_bs,in_bs,tw_bs,Li_bs} = req.body;
let updateBasics = {title_bs,lc_bs,p_bs,email_bs,ph_bs,fb_bs,in_bs,tw_bs,Li_bs};
const myBasics = await Basics.findByIdAndUpdate(req.params.id,updateBasics,{new:true});
res.status(203).json(myBasics);

}
catch(err){
res.status(500).json({error:err.message})

}
    })













//عملت كده علشان عندي اكتر من schima and model فعلشان اعرف اعرفهم فلف واحد عملت كده
module.exports = { router ,Contact ,Basics };