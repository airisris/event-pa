/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/

const express = require("express");
// create an express router
const router = express.Router();

const {
  getRegistrations,
  addRegistration,
} = require("../controllers/registration");
const Registration = require("../models/registration");

// get all registrations for a specific event id
router.get("/", async (req, res) => {
  try {
    const event = req.query.event;

    // makes sure event query exists
    if (!event) {
      return res.status(400).send({
        message: "Event id is required",
      });
    }

    res.status(200).send(await getRegistrations(event));
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Unknown error" });
  }
});

// add new registration
router.post("/", async (req, res) => {
  try {
    const event = req.body.event;
    const name = req.body.name;
    const email = req.body.email;
    const phone = req.body.phone;

    // error checking
    if (!event || !name || !email || !phone) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    // cannot register with the same email for the same event
    const registration = await Registration.findOne({
      event: event,
      email: email,
    });

    if (registration) {
      return res
        .status(400)
        .send({ error: "Email already registred for the event" });
    }

    res.status(200).send(await addRegistration(event, name, email, phone));
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

module.exports = router;
