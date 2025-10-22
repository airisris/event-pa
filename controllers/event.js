/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/

// import event model
const Event = require("../models/event");

async function getEvents(
  sortBy = "date",
  sort = 1,
  page = 1,
  limit = 10,
  category
) {
  // create an empty container for filter
  let filter = {};
  // if category exists, then only add it into the filter container
  if (category) {
    filter.category = category;
  }

  // apply the filters
  return await Event.find(filter)
    .populate("organizer")
    .limit(limit) // limit the number of items
    .skip((page - 1) * limit)
    .sort({ [sortBy]: sort }); // date: 1 (asc)
}

async function getEvent(id) {
  // get event by id
  return await Event.findById(id).populate("organizer");
}

async function addEvent(
  title,
  organizer,
  date,
  location,
  category,
  description
) {
  // create new event
  const newEvent = new Event({
    title,
    organizer,
    date,
    location,
    category,
    description,
  });
  // save the new event into MongoDB
  await newEvent.save(); // clicking the save button
  return newEvent;
}

async function updateEvent(
  id,
  title,
  organizer,
  date,
  location,
  category,
  description
) {
  // update event
  return await Event.findByIdAndUpdate(
    id,
    {
      title,
      organizer,
      date,
      location,
      category,
      description,
    },
    {
      new: true,
    }
  );
}

async function deleteEvent(id) {
  // delete event
  return await Event.findByIdAndDelete(id);
}

module.exports = {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
};
