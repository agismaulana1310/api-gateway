require('dotenv').config();
const {APP_NAME} = process.env;
const express = require('express');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

const VerifyToken = require('./middleware/VerifyToken');

console.log(`App Name: ${APP_NAME}`);

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.use('/orders', VerifyToken, require('./routes/orders'));

module.exports = app;
