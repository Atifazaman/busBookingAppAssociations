const express=require('express')
const app=express()
const db=require('./utils/db-connection')
const models=require('./models')
const userRoute=require('./routes/userRoute')
const busRoute=require('./routes/busesRoute')
require('./models')
const bookingRoute=require('./routes/bookingRoute')

app.use(express.json())
app.use("/users",userRoute)
app.use("/buses",busRoute)
app.use("/bookings",bookingRoute)

db.sync({alter:true}).then(()=>{
    app.listen(3000,()=>{
    console.log("Server is running")
})
}).catch((err)=>{
    console.log(err)
})
