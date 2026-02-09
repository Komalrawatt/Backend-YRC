const mongoose= require("mongoose")
const ContactUs= require("../models/person")
exports.createContact= async(req, res)=>{
    try{
        const {fullName, address, phoneNo, message} = req.body;
        if(!fullName || !address || !phoneNo || !message){
            return res.status(400).json({
                error: "All fields are required",
            })
        }
        const contact = new ContactUs({
            fullName, address, phoneNo, message
        });

        const savedContact = await contact.save();
        if(savedContact){  
            return res.status(201).json({
                message: "Contact created successfully",
                contact: savedContact
            })  
        }
       
    }
    catch(error){
        return res.status(500).json({
            error: "Error while creating contact",
        })
    }
}

