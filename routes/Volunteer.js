const express = require('express')
const router = express.Router();
const {createVolunteer} = require("../controllers/Volunteers")
router.post("/volunteer", createVolunteer);   
module.exports = router; 