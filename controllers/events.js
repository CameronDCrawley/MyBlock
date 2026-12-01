const Event = require("../app/models/Event")
const cloudinary = require("../middleware/cloudinary")

module.exports = {
  createEvent: async (req,res)=> {
    try{
          let image = "";
          let cloudinaryId = "";
          if(req.file){
            const result = await cloudinaryId.uploader.upload(req.file.path);
            image = result.secure_url;
            cloudinaryId = result.public_id;

          }
                await Event.create({
                    title:req.body.event,
                    description:req.body.description,
                    date:req.body.eventDate,
                    startTime:req.body.startTime,
                    endTime:req.body.endTime,
                    spots:req.body.volunteersNeeded,
                    skills:(req.body.skills || '').split(',').map(s=> s.trim()).filter(Boolean),
                    placeId:req.body.placeId,
                    orgId:req.user._id,
                    image:image,
                    cloudinaryId:cloudinaryId,
                })
            
            res.redirect(req.user.role === 'organization' ? '/organization' : '/volunteer')
        } catch(err){
            console.error(err)
            req.flash('eventMessage', 'Could not post event. Check the event details')
            res.redirect('/organization')
        }
  },
  editEvent: async (req,res) => {
await Event.updateOne(
            { _id:req.params.id, orgId:req.user._id},
            {$set:{
                date:req.body.eventDate,
                startTime:req.body.startTime,
                spots:req.body.volunteersNeeded
            }}
        )
        res.redirect('/organization')
    

  },
  deleteEvent: async (req,res) => {
   try { 
    await Event.deleteOne({_id: req.params.id,orgId:req.user._id})
   } catch(err){
    console.log(err)
   }
        res.redirect('/organization')
  },

  signup: async (req,res) => {
    try{
        let signupInfo = await Event.updateOne(
            {
            _id: req.params.id,
            signups:{$ne:req.user._id},
            $expr:{$lt:[{$size:'$signups'},'$spots']},
            
            },
            {$push:{signups:req.user._id}}

        )
        req.flash('feedMessage', signupInfo.modifiedCount ? "You're signed up!" : 'Signups are filled or you already signed up.')
    } catch(err){
        console.log(err)
        req.flash('feedMessage','Could not sign up.Try again')
    }
        res.redirect('/volunteer')
    
  },

  cancel: async (req,res) => {
    try{
        await Event.updateOne(
            {_id: req.params.id},
            {$pull:{signups:req.user._id}}
           )
        req.flash('feedMessage','Your signup has been cancelled')
    } catch(err){
        console.log(err)
    }
        res.redirect('/volunteer')
    
  }


}