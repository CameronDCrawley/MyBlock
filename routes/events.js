const express = require("express");
const router = express.Router();
const eventsController = require("../controllers/events");
const { ensureAuth, requireRole } = require("../middleware/auth");

//Post Routes - simplified for now
router.post("/", ensureAuth, requireRole("organization"), eventsController.createEvent);

router.post("/:id/edit",ensureAuth, requireRole("organization"), eventsController.editEvent);

router.post("/:id/delete",ensureAuth, requireRole("organization"), eventsController.deleteEvent);

router.post("/:id/signup",ensureAuth, requireRole("volunteer"), eventsController.signup);

router.post("/:id/cancel",ensureAuth, requireRole("volunteer"), eventsController.cancel);


module.exports = router;
