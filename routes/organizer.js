/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/

const express = require("express");
// create an express router
const router = express.Router();

const {
  getOrganizers,
  getOrganizer,
  addOrganizer,
  updateOrganizer,
  deleteOrganizer,
} = require("../controllers/organizer");

// get all organizers
router.get("/", async (req, res) => {
  try {
    res.status(200).send(await getOrganizers());
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Unknown error" });
  }
});

// get organizer by id
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    res.status(200).send(await getOrganizer(id));
  } catch (error) {
    console.log(error);
    res.status(400).send({ error: "Unknown error" });
  }
});

// add new organizer
router.post("/", async (req, res) => {
  try {
    const name = req.body.name;
    const bio = req.body.bio;
    const contact = req.body.contact;

    // error checking
    if (!name) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    res.status(200).send(await addOrganizer(name, bio, contact));
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// update an organizer by id
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const name = req.body.name;
    const bio = req.body.bio;
    const contact = req.body.contact;

    // error checking
    if (!name) {
      return res.status(400).send({
        message: "All the fields are required",
      });
    }

    res.status(200).send(await updateOrganizer(id, name, bio, contact));
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

// delete an organizer by id
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    await deleteOrganizer(id);

    res.status(200).send({
      message: `Organizer with the ID of ${id} has been deleted`,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: "Unknown error" });
  }
});

module.exports = router;
