

const express = require('express');
const route  = express.Router();

const {
    getDashboard,
} = require('../controllers/dashboard.controller');

route.get ('/', getDashboard);

module.exports = route;