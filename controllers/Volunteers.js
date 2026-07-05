const mongoose= require("mongoose")
const volunteer= require("../models/volunteer")
exports.createVolunteer= async(req, res)=>{
    try{
        const {fullName, rollNo, phone, course, batch, college, address} = req.body;
        console.log("chla code");
        
        if(!fullName || !rollNo || !phone || !course || !batch || !address || !college){
            return res.status(400).json({
                error: "All fields are required",
            })
        }
        const newVolunteer = new volunteer({
            fullName, rollNo, phone, course, batch, college, address
        });
        console.log(newVolunteer);
        
        const savedVolunteer = await newVolunteer.save();
        if(savedVolunteer){  
            return res.status(201).json({
                message: "Your registration as a volunteer has been successfully submitted. We will contact you soon.",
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

