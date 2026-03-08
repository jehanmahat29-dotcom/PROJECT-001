const moongoose = require("mongoose");

const userSchema = new moongoose.Schema({
    name: {
        type: String,
        required: [true, "Please add a name"]
    },
    email: {
        type: String,
        required: [true, "Please add a email"]
    },
    password: {
        type: String,
        required: [true, "Please add a password"]
    }
},
    {
        timestamps: true
    }
);

module.exports = moongoose.model("User", userSchema);