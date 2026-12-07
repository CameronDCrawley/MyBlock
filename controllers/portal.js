const Place = require('../app/models/Places')
const Event = require('../app/models/Event')

// turn skills and interests into an array
const toList = s => (s || '').split(',').map(x => x.trim()).filter(Boolean)

module.exports = {
    // get every event a person is signed up for
  getVolunteer: async (req,res) => { const myShifts= await Event.find({signups:req.user._id}).sort({date:1}).populate('placeId')
  const now = new Date()
            const year = req.query.month ? Number(req.query.month.slice(0,4)): now.getFullYear()
            const month = req.query.month ? Number(req.query.month.slice(5,7)) - 1 : now.getMonth()
      const today = new Date(); today.setHours(0,0,0,0)
  // any event coming up that im not signed up for 
      const upcoming = await Event.find({date: {$gte: today},signups: {$ne:req.user._id}}).sort({date:1}).populate('placeId').lean()
  
      const mySkills = (req.user.skills || []).map(s => s.toLowerCase())
      const myInterests = [...(req.user.interests || []), req.user.jobTitle || '']
      .map(s=> s.toLowerCase())
      .filter(Boolean)

      const recommended = []
  
      for (const e of upcoming){
          if (!e.placeId) continue // no location
          if (e.signups.length >= e.spots) continue //full

          const eventSkills = (e.skills || []).map(s => s.toLowerCase())
          const eventText = `${e.title} ${e.description || ''}`.toLowerCase()

          const reasons = []
// add a reason for each match same zip , shared skill or interest
          if (e.placeId.zip === req.user.zip)reasons.push('Near You')
          if (eventSkills.some(s => mySkills.includes(s))) reasons.push('Matches your skills') 
          if (myInterests.some(i => eventText.includes(i) || eventSkills.includes(i))) reasons.push('Matches your interests') 

           if(reasons.length)
             {
              e.reasons = reasons
              recommended.push(e)
          }
      }
      recommended.sort((a,b)=> b.reasons.length - a.reasons.length)
  
              res.render('volunteerPortal.ejs', { message: req.flash('feedMessage'),myShifts,recommended:recommended.slice(0,3),year, month});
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
            const now = new Date()
            const year = req.query.month ? Number(req.query.month.slice(0,4)): now.getFullYear()
            const month = req.query.month ? Number(req.query.month.slice(5,7)) - 1 : now.getMonth()

            let places = 
                await Place.find({ownerId:req.user._id}).sort({name:1})
                if(places.length === 0) places = await Place.find().sort({name:1})
             const myEvents = 
            await Event.find({orgId:req.user._id}).sort({date:1}).populate('placeId').populate('signups','name')
                res.render('organizationPortal.ejs',{places,myEvents,year,month, message:req.flash('eventMessage')})
          }

        }