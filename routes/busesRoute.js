const express=require('express')
const busesRoute=express.Router()
const busController=require('../controller/busesController')


busesRoute.get("/available/:seats",busController.getAvailableSeats)
busesRoute.post("/",busController.addBus)
busesRoute.get("/:id/bookings",busController.getBusBookings)


module.exports=busesRoute