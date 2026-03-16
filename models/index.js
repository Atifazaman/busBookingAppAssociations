const users=require('./users')
const buses=require('./buses')
const bookings=require('./bookings')


users.hasMany(bookings)
bookings.belongsTo(users)

buses.hasMany(bookings)
bookings.belongsTo(buses)

module.exports={
    users,
    buses,
    bookings
}