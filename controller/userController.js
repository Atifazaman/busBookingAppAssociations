const User=require('../models/users')
const Bookings=require('../models/bookings')



const addUser=async(req,res)=>{
try{
const {name,email}=req.body
const user=await User.create({
    name:name,
    email:email
})
res.status(201).json(user)
}catch(err){
res.status(500).send(err.message)
}
}



const retrievedAllUser=async(req,res)=>{
    try{
    const users=await User.findAll()
    res.status(200).json(users)
    }catch(err){
     res.status(500).send(err.message)   
    }
}


const getUserBookingDetails=async(req,res)=>{
const bookings=await Bookings.findAll({
    where:{userId:req.params.id},
    attributes: ["id", "seatNumber"],   
  include: {
    model: User,
    attributes: ["name", "email"]            
  }
})
 res.json(bookings);
}
module.exports={
    addUser,
    getUserBookingDetails,
    retrievedAllUser
}