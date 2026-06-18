const express = require('express');
const router = express.Router();
const { getAlarms, enableAlarm, disableAlarm, testAlarm } = require('../controllers/alarmController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect); // All alarm routes require authentication

router.get('/', authorize('Admin', 'Disaster Management Officer'), getAlarms);
router.post('/enable', authorize('Admin', 'Disaster Management Officer'), enableAlarm);
router.post('/disable', authorize('Admin', 'Disaster Management Officer'), disableAlarm);
router.post('/test', authorize('Admin'), testAlarm);

module.exports = router;
