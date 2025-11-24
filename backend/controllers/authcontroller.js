const User = require("../models/User");
const jwt = require("jsonwebtoken");

const genratetoken = (id) => {
  return jwt.sign({ id }, "Abhinavdonotsmoke", { expiresIn: "1d" });
};

exports.registeruser = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ mesage: "User already Exist" });
    }
    const user = await User.create({ name, email, password });
    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        mail: user.email,
        // token: genratetoken(user._id),
      });
        console.log(genratetoken(user._id));
    } else {
      res.status(400).json({ message: "Invalid user data" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        // token: genratetoken(user._id),
      });
      console.log(genratetoken(user._id));
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
