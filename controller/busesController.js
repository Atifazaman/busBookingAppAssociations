const Buses=require('../models/buses')
const Booking=require("../models/bookings")



const {Op}=require('sequelize')
const getAvailableSeats=async(req,res)=>{
    try{
        const {seats}=req.params
  const seatAvailable=await Buses.findAll({where:{
    available_seats:{
        [Op.gt]:seats
    }
  }})

  res.status(200).json(seatAvailable)
    }catch(err){
        res.status(500).send(err.message)
    }
  
}
const addBus=async(req,res)=>{
try{
const {bus_no,totalSeats,availableSeats}=req.body
const bus=await Buses.create({
    bus_no:bus_no,
    total_seats:totalSeats,
    available_seats:availableSeats
})
res.status(201).json(bus)
}catch(err){
     res.status(500).send(err.message)
}
}


const getBusBookings=async(req,res)=>{
 const booking=await Booking.findAll({
    where:{busId:req.params.id},
    attributes: ["id", "seatNumber"],   
  include: {
    model: Buses,
    attributes: ["bus_no"]            
  }
 })
 res.status(200).json(booking)
}

module.exports={
    getAvailableSeats,addBus,getBusBookings
}