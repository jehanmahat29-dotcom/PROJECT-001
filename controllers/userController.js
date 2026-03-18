const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const users = require("../models/userModels");

// @desc Register user
// @route POST /api/users
// @access Public
const registerUser = asyncHandler (async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are Mandatory" });
    }

    // Check if user exists
    const userAvailable = await users.findOne({ email });

    if (userAvailable) {
       return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log( "Hashed password: ", hashedPassword);

    // Create user
    const user = await users.create({
        name,
        email,
        password: hashedPassword,
    });
    console.log(`User created: , ${user}`);

    if (user) {
      return  res.status(201).json({
            message: "User registered successfully",
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    } else {
      return  res.status().json({ message: "Invalid user data" });
    }
});

// @desc login all users
// @route POST /api/users
// @access Public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return  res.status(400).json({ message: "All fields are Mandatory" });
    }

    // Check for user email
    const user = await users.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
        const accestoken = jwt.sign(
            {
                user: {
                    name: user.name,
                    email: user.email,
                    id: user.id,
                },
            },
            process.env.ACCESS_TOKEN_SECRET,
            {
                expiresIn: "15m",
            }
        );
       return res.status(200).json({message: "User logged in successfully",accestoken});
    }else {
       return res.status(400).json({ message: "User email or password is not valid" });
    }
});

const currentUser = asyncHandler(async (req, res) => {
    res.status(200).json(req.user);
});

module.exports = { registerUser, loginUser, currentUser };
