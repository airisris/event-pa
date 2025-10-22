/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/

const express = require("express");
// create an express router
const router = express.Router();

const {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
} = require("../controllers/event");

// get all events
router.get("/", async (req, res) => {
  try {
    const sortBy = req.query.sortBy;
    const sort = req.query.sort === "desc" ? -1 : 1;
    const page = req.query.page;
    const limit = req.query.limit;
    const category = req.query.category;

    res.status(200).send(await getEvents(sortBy, sort, page, limit, category));
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// get event by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    res.status(200).send(await getEvent(id));
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Unknown error" });
  }
});

// add new event
router.post("/", async (req, res) => {
  try {
    const title = req.body.title;
    const organizer = req.body.organizer;
    const date = req.body.date;
    const location = req.body.location;
    const category = req.body.category;
    const description = req.body.description;

    // error checking
    if (!title || !organizer || !date || !location) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    res
      .status(200)
      .send(
        await addEvent(title, organizer, date, location, category, description)
      );
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// update an event by id
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const title = req.body.title;
    const organizer = req.body.organizer;
    const date = req.body.date;
    const location = req.body.location;
    const category = req.body.category;
    const description = req.body.description;

    // error checking
    if (!title || !organizer || !date || !location) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    res
      .status(200)
      .send(
        await updateEvent(
          id,
          title,
          organizer,
          date,
          location,
          category,
          description
        )
      );
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// delete an event by id
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteEvent(id);

    res.status(200).send({
      message: `Event with the ID of ${id} has been deleted`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

module.exports = router;
