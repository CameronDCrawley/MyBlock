const Event = require("../app/models/Event")

module.exports = {
  getIndex: async(req, res) => {
     const zip = (req.query.zip || '').trim()
      try {  
        const today = new Date(); today.setHours(0,0,0,0)
        let events = await Event.find({date:{$gte:today}})
        .sort({date:1})
        .populate('placeId')
        .populate('orgId','name')
        if (zip) events = events.filter(e => e.placeId && e.placeId.zip === zip)
        res.render('index',{events,zip,message:req.flash('feedMessage')})
      }catch(err){
        console.log(err)
            console.error(err)
            res.render('index.ejs', {events: [], zip,message: ['Events are not loading correctly']})
        
      }
},
    getPortal:(req,res) => {
      res.redirect(req.user.role === "organization" ? "/organization" : "/volunteer")
    },
  };
