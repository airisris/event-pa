/*
    instruction: setup the organizer controller with the following functions:
    - getOrganizers - Retrieve all organizers
    - getOrganizer - Retrieve a specific organizer
    - AddNewOrganizer - Add a new organizer
    - updateOrganizer - Update an organizer
    - deleteOrganizer - Delete an organizer
*/

// import the organizer model
const Organizer = require("../models/organizer");

async function getOrganizers() {
  // get all organizers
  return await Organizer.find();
}

async function getOrganizer(id) {
  // get organizer by id
  return await Organizer.findById(id);
}

async function addOrganizer(name, bio, contact) {
  // create new organizer
  const newOrganizer = new Organizer({
    name,
    bio,
    contact,
  });
  // save the new organizer into MongoDB
  await newOrganizer.save(); // clicking the save button
  return newOrganizer;
}

async function updateOrganizer(id, name, bio, contact) {
  // update organizer
  return await Organizer.findByIdAndUpdate(
    id,
    {
      name,
      bio,
      contact,
    },
    {
      new: true,
    }
  );
}

async function deleteOrganizer(id) {
  // delete organizer
  return await Organizer.findByIdAndDelete(id);
}

module.exports = {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
};
