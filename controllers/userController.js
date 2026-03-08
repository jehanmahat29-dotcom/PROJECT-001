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
        res.status(400);
        throw new Error("All fields are Mandatory");
    }

    // Check if user exists
    const userAvailable = await users.findOne({ email });

    if (userAvailable) {
        res.status(400);
        throw new Error("User already exists");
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
        res.status(201).json({
            message: "User registered successfully",
            _id: user.id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error("Invalid user data");
    }
});

// @desc login all users
// @route POST /api/users
// @access Public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        res.status(400);
        throw new Error("All fields are Mandatory");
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
        res.status(200).json({message: "User logged in successfully",accestoken});
    }else {
        res.status(400);
        throw new Error("User email or password is not valid");
    }
});

const currentUser = asyncHandler(async (req, res) => {
    res.status(200).json(req.user);
});

module.exports = { registerUser, loginUser, currentUser };
