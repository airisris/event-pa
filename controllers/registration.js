/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/

// import registration model
const Registration = require("../models/registration");

async function getRegistrations(event) {
  // get all registrations
  return await Registration.find({event: event}).populate("event");
}

async function addRegistration(event, name, email, phone, registrationDate) {
  // create new registration
  const newRegistration = new Registration({
    event,
    name,
    email,
    phone,
    registrationDate,
  });
  // save the new registration into MongoDB
  await newRegistration.save(); // clicking the save button
  return newRegistration;
}

module.exports = {
  getRegistrations,
  addRegistration,
};
