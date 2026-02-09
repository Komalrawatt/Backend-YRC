const mongoose= require("mongoose")
const ContactUs= require("../models/person")
exports.createContact= async(req, res)=>{
    try{
        const {name, address, PhoneNo, message} = req.body;
        if(!name || !address || !PhoneNo || !message){
            return res.status(400).json({
                error: "All fields are required",
            })
        }
        const contact = new ContactUs({
            name, address, PhoneNo, message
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

