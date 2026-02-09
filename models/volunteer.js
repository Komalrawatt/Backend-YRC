// import mongoose
const mongoose = require('mongoose');


//route handler
const volunteerSchema = new mongoose.Schema({
   fullName:{
    type:String,
    required:true
   },
    rollNo:{
        type:String,
        required:true,
        
    },
    phone:{
        type:Number,
        required:true
    }
    ,
    course:{
        type: String,
        required:true
    },
    batch:{
        type: String,   
        required:true
    },
    college:{
        type: String,   
        required:true
    },
    address:{
        type: String,
        required:true
    }
});


//export
module.exports= mongoose.model("Volunteer", volunteerSchema); 