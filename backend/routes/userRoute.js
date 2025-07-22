const express = require("express");
const { getUsers, addUsers, claimPoints, getLeaderboard } = require("../controllers/userController");

const router = express.Router();

router.get("/", getUsers);
router.post("/", addUsers);
router.post("/claim/:id", claimPoints);
router.get("/leardboard", getLeaderboard);

module.exports = router;