const asyncHandler = require ("express-async-handler");
const constants = require("../routes/constants");

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;
    res.status(statusCode);
    switch (statusCode) {
        case 400 : VALIDATION_ERROR
            res.json({ 
            title : "Validation Error",
            message : err.message,
            stackTrace : err.stack
        });
        break;

        case 401 : UNAUTHORIZED
            res.json({ 
            title : "Unauthorized",
            message : err.message,
            stackTrace : err.stack
        });
        break;

        case 403 : FORBIDDEN
            res.json({ 
            title : "Forbidden",
            message : err.message,
            stackTrace : err.stack
        });
        break;

        case 404 : NOT_FOUND
            res.json({ 
            title : "Not Found",
            message : err.message,
            stackTrace : err.stack
        });
        break;

        case 500 : SERVER_ERROR
            res.json({ 
            title : "Server Error",
            message : err.message,
            stackTrace : err.stack
        });
        break;
    }
}
module.exports = errorHandler;