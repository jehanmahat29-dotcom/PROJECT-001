require("dotenv").config();

const express = require("express");
const connectDb = require("./config/db");

const{ getContacts,
     createContact,
      getContact,
       updateContact,
        deleteContact } = require("./controllers/contactController");
const errorHandler = require("./middleware/errorHandler");

connectDb();
const app = express();

const port = process.env.PORT || 5000;

app.use(express.urlencoded({extended: false}));
app.use(express.json());

app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});