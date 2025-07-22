const User = require("../models/User");
const History = require("../models/History");

const getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

const addUsers = async (req, res) => {
    const { name } = req.body;
    const user = new User({ name });
    await user.save();
    res.json(user);
};

const claimPoints = async (req, res) => {
    const userId = req.params.id;
    const points = Math.floor(Math.random() * 10) + 1;
    
    const user = await User.findById(userId);
    if (!user) return res.status(404).send("User not found");

    user.totalPoints += points;
    await user.save();

    const history = new History({ userId, pointsClaimed: points });
    await history.save();

    res.json({ message: "Points claimed", points });
};

const getLeaderboard = async (req, res) => {
    const users = await User.find().sort({ totalPoints: -1 }).limit(10);
    const ranked = users.map((user, index) => ({
        name: user.name,
        totalPoints: user.totalPoints,
        rank: index + 1,
    }));

    res.json(ranked);
};

module.exports = { getUsers, addUsers, claimPoints, getLeaderboard };