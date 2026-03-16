const express=require('express')
const userRoute=express.Router()
const userController=require('../controller/userController')

userRoute.get("/",userController.retrievedAllUser)
userRoute.post("/",userController.addUser)
userRoute.get("/:id/bookings",userController.getUserBookingDetails)

module.exports=userRoute