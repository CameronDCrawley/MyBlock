const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth");
const homeController = require("../controllers/home");
const portalController = require("../controllers/portal");
const apiController = require("../controllers/api");
const { ensureAuth, requireRole } = require("../middleware/auth");

//Main Routes - simplified for now
router.get("/", ensureAuth,homeController.getIndex);
router.get("/portal", ensureAuth, homeController.getPortal);
router.get("/volunteer", ensureAuth, requireRole("volunteer"),portalController.getVolunteer);
router.post("/volunteerInfo",ensureAuth, requireRole("volunteer") , portalController.saveVolunteerInfo);
router.get("/organization", ensureAuth, requireRole("organization"),portalController.getOrganization);
router.get("/api/places", apiController.getPlaces);
router.get("/api/events", apiController.getEvents);
router.get("/login", authController.getLogin);
router.post("/login", authController.postLogin);
router.post("/guest",authController.postGuest)
router.get("/logout", authController.logout);
router.get("/signup", authController.getSignup);
router.post("/signup", authController.postSignup);

module.exports = router;
