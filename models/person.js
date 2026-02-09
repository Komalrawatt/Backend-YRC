// import mongoose
const mongoose = require('mongoose');


//route handler
const personSchema = new mongoose.Schema({
   name:{
    type:String,
    required:true
   },
    address:{
        type:String,
        required:true
    },
    PhoneNo:{
        type:Number,
        required:true
    }
    ,
    message:{
        type: String,
        required:true
    }
});


//export
module.exports= mongoose.model("Person", personSchema); 