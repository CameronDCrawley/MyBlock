const Place = require('../app/models/Places')
const Event = require('../app/models/Event')

module.exports = {
  getPlaces: async (req,res) => {
    try{
        const places = await Place.find({},'name type kind address zip lat lng hours phone')
        res.json(places)
       }
       catch(err){
        console.log(err)
        res.status(500).json({error:'Places unable to load'})
       }
      },
      getEvents: async (req,res) => {
       try{
                       const today = new Date(); today.setHours(0,0,0,0)
                       const events = await Event.find({date:{$gte:today}}).sort({date:1}).populate('placeId')
                       res.json(events.filter(e=>e.placeId).map(e=> ({
                           id:e._id,
                           title:e.title,
                           date:e.date,
                           startTime:e.startTime,
                           endTime:e.endTime,
                           spotsLeft:e.spots - e.signups.length,
                           placeName:e.placeId.name,
                           address:e.placeId.address,
                           lat:e.placeId.lat,
                           lng:e.placeId.lng,
                       })))
                   } catch(err){
                       console.error(err)
                       res.status(500).json({error:'No events are loading'})
                
              }
        },
      }
