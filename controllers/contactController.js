const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModels");

// @desc Get all contacts
// @route GET /api/contacts
// @access Private
const getContacts = asyncHandler ( async (req, res) => {
    const contacts = await Contact.find({ user_id: req.user.id });
    return res.status(200).json({ message: "contacts fetched successfully", contacts });
});

// @desc Create new contact
// @route POST /api/contacts
// @access Private
const createContact = asyncHandler ( async (req, res) => {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !phone || !message) {
        return res.status(400).json({ message: "All fields are Mandatory" });
    }
    const contact = await Contact.create({
        name,
        email,
        phone,
        message,
        user_id: req.user.id,
    });
    return res.status(201).json(contact);
});

// @desc Get contact
// @route GET /api/contacts/:id
// @access Private
const getContact = asyncHandler ( async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        return res.status(404).json({ message: "Contact not found" });
    }
    return res.status(200).json({ message: "Contact fetched successfully", contact });
});

// @desc Update contact
// @route PUT /api/contacts/:id
// @access Private
const updateContact = asyncHandler ( async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        return res.status(404).json({ message: "Contact not found" });
    }
    if (contact.user_id.toString() !== req.user.id) {
        return res.status(403).json({ message: "User does not have access to update this contact" });
    }
    const updatedContact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    return res.status(200).json({ message: "Contact updated successfully", updatedContact });
});

// @desc Delete contact
// @route DELETE /api/contacts/:id
// @access Private
const deleteContact = asyncHandler ( async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
         returnres.status(404).json({ message: "Contact not found" });
    }
    if (contact.user_id.toString() !== req.user.id) {
        return res.status(403).json({ message: "User does not have access to delete this contact" });
    }
    await contact.deleteOne({ _id: req.params.id });
    return res.status(200).json({ message: "Contact deleted successfully", contact });
});

module.exports = {
    getContacts,
    createContact,
    getContact,
    updateContact,
    deleteContact,
};