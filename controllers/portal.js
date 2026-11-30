const Place = require('../app/models/Places')
const Event = require('../app/models/Event')

const toList = s => (s || '').split(',').map(x => x.trim()).filter(Boolean)

module.exports = {
  getVolunteer: async (req,res) => { const myShifts= await Event.find({signups:req.user._id}).sort({date:1}).populate('placeId')
      const today = new Date(); today.setHours(0,0,0,0)
  
      const upcoming = await Event.find({date: {$gte: today},signups: {$ne:req.user._id}}).sort({date:1}).populate('placeId')
  
      const recommended = []
  
      for (const e of upcoming){
          if (!e.placeId) continue // no location
          if (e.signups.length >= e.spots) continue //full
          if (e.placeId.zip === req.user.zip){
              recommended.push(e)
          }
      }
  
              res.render('volunteerPortal.ejs', { message: req.flash('feedMessage'),myShifts,recommended:recommended.slice(0,3)});
          },

          saveVolunteerInfo:async(req,res) => {
            req.user.name = req.body.volunteerName
                            req.user.jobTitle = req.body.title
                            req.user.interests = toList(req.body.interests)
                            req.user.skills = toList(req.body.skills)
                            req.user.description = req.body.description
                            req.user.zip = req.body.zip
                            await req.user.save()
                            req.flash('feedMessage', 'Profile saved')
                        
                        res.redirect('/volunteer')
          },

          getOrganization: async (req,res)=> {
            let places = 
                await Place.find({ownerId:req.user._id}).sort({name:1})
                if(places.length === 0) places = await Place.find().sort({name:1})
             const myEvents = 
            await Event.find({orgId:req.user._id}).sort({date:1}).populate('placeId').populate('signups','name')
                res.render('organizationPortal.ejs',{places,myEvents, message:req.flash('eventMessage')})
          }

        }