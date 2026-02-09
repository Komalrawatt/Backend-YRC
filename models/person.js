// import mongoose
const mongoose = require('mongoose');


//route handler
const personSchema = new mongoose.Schema({
   fullName:{
    type:String,
    required:true
   },
    address:{
        type:String,
        required:true
    },
    phoneNo:{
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