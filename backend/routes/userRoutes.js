const express = require("express");
const router = express.Router();
const { getUsers,createUser } = require("../controllers/userController");

router.get("/users", getUsers);

router.post("/users", createUser);

router.use(express.json());




module.exports = router;
