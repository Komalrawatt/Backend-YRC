// import mongoose
const mongoose = require('mongoose');


//route handler
const volunteerSchema = new mongoose.Schema({
   name:{
    type:String,
    required:true
   },
    rollno:{
        type:String,
        required:true,
        
    },
    phoneNo:{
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
    message:{
        type: String,
        required:true
    }
});


//export
module.exports= mongoose.model("Volunteer", volunteerSchema); 