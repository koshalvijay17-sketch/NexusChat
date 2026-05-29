const router = require("express").Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");


// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const hashedPassword =
      await bcrypt.hash(req.body.password, 10);

    const newUser = new User({
      username: req.body.username,
      email: req.body.email,
      password: hashedPassword,
    });

    await newUser.save();

    res.status(201).json("User Created");
  } catch (err) {
    res.status(500).json(err);
  }
});


// LOGIN
router.post("/login", async (req, res) => {
  try {
    const user = await User.findOne({
      email: req.body.email,
    });

    if (!user)
      return res.status(404).json("User Not Found");

    const validPassword =
      await bcrypt.compare(
        req.body.password,
        user.password
      );

    if (!validPassword)
      return res.status(400).json("Wrong Password");

    const token = jwt.sign(
      { id: user._id },
      "SECRET_KEY"
    );

    res.status(200).json({
      token,
      user,
    });

  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;