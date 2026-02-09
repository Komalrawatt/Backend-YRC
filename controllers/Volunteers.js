const mongoose= require("mongoose")
const volunteer= require("../models/volunteer")
exports.createVolunteer= async(req, res)=>{
    try{
        const {name, rollno, phoneNo, course, batch, message} = req.body;
        console.log("chla code");
        
        if(!name || !rollno || !phoneNo || !course || !batch || !message){
            return res.status(400).json({
                error: "All fields are required",
            })
        }
        const newVolunteer = new volunteer({
            name, rollno, phoneNo, course, batch, message
        });
        console.log(newVolunteer);
        
        const savedVolunteer = await newVolunteer.save();
        if(savedVolunteer){  
            return res.status(201).json({
                message: "Volunteer created successfully",
                volunteer: savedVolunteer
            })  
        }
       
    }
    catch(error){
        return res.status(500).json({
            error: "Error while creating volunteer",
        })
    }
}

