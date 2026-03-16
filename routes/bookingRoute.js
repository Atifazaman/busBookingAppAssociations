const bookingController=require('../controller/bookingController')
const express=require('express')
const bookingRoute=express.Router()



bookingRoute.post("/",bookingController.createBooking)

module.exports=bookingRoute