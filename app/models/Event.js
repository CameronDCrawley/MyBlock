const mongoose = require('mongoose')


const eventSchema = new mongoose.Schema({
  title: {type:String, required:true},
  description: String,
  date: {type:Date, required:true},
  startTime: String,
  endTime:String,
  spots:{type:Number,default:10},
  skills: [String],
  image: {
    type: String,
    require: true,
  },
  cloudinaryId:String,
  placeId: {type:mongoose.Schema.Types.ObjectId, ref:'Places', required:true},
  orgId: {type:mongoose.Schema.Types.ObjectId, ref:'User', required:true},
  signups: [{type:mongoose.Schema.Types.ObjectId, ref:'User'}]
},{timestamps:true})


module.exports= mongoose.model('Event',eventSchema,'Events')