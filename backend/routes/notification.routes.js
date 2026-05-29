const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notification.controller');
const { verifyToken } = require('../middlewares/auth.middleware');

router.get('/user', verifyToken, notificationController.getUserNotifications);

module.exports = router;
