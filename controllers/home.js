const Event = require("../app/models/Event")

module.exports = {
  getIndex: async(req, res) => {
    if(!req.user){
      return res.render("landing.ejs")
    }
    // read the zip
     const zip = (req.query.zip || '').trim()
     // which month to show on calendar
     const now = new Date()
     const year = req.query.month ? Number(req.query.month.slice(0,4)): now.getFullYear()
     const month = req.query.month ? Number(req.query.month.slice(5,7)) - 1 : now.getMonth()

      try {  
        // get events from today and after
        const today = new Date(); today.setHours(0,0,0,0)
        let events = await Event.find({date:{$gte:today}})
        .sort({date:1})
        .populate('placeId')
        .populate('orgId','name')
        // if you search only show the ones in that zip code
        if (zip) events = events.filter(e => e.placeId && e.placeId.zip === zip)
        res.render('index',{events,zip,year, month, message:req.flash('feedMessage')})
      }catch(err){
        console.log(err)
            console.error(err)
            res.render('index.ejs', {events: [], zip,year, month, message: ['Events are not loading correctly']})
        
      }
},
    getPortal:(req,res) => {
      res.redirect(req.user.role === "organization" ? "/organization" : "/volunteer")
    },
  };
