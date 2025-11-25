const express = require('express')
const router = express.Router();
const contController = require('../Controller/Contactcontroller')

router.post('/contactdata', contController.create)

module.exports = router