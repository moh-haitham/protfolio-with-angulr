const express = require('express');
const app = express();
const port = 3000;
 const path = require('path');
 const cors = require('cors');
 const mongoose =require('mongoose');
 app.use((cors()));
mongoose.connect( process.env.MONGODB_URI || 'mongodb://localhost:27017/server').
then(_=>console.log('database connected'))
.catch(err=>console.error('database connection error:', err));

app.use(express.json());
app.use('/uploads',express.static(path.join(__dirname, './uploads')));


//انا حددت للمسارين اللي عندي للrouter و حددتهم بعد كده اسهل 
//contact
const {router:ContactRouter}  = require('./contact.js')
app.use('/contact', ContactRouter);
app.use('/basics', ContactRouter);
/*******************************************************************************/
//services
const {router:ServiceRouter} = require('./service.js')
app.use ('/serv',ServiceRouter); //عملت كده علشان الrouter هستخدمه لملفات كتير فبعمله declear علشان ميحصلش لغبطه لكل فايل
app.use('/gall',ServiceRouter);
/******************************************************************************/
//about
const {router:aboutRouter} = require('./about.js')
app.use('/about',aboutRouter);
app.use('/founder',aboutRouter);
/**************************************************************************** */
//home
const {router:homeRouter}= require ('./homepage.js')
app.use('/home',homeRouter);
/**************************************************************************** */
//headerfooter
const {router:headerfooterRouter} = require('./headerfooter.js')
app.use('/headerfooter',headerfooterRouter);
/**************************************************************************** */


























app.listen(3000,_=>console.log(`server started at port :${port}`));