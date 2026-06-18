const Alarm = require('../models/Alarm');

// @desc    Get alarm status for all locations
// @route   GET /api/alarm
// @access  Protected
exports.getAlarms = async (req, res, next) => {
  try {
    const alarms = await Alarm.find().populate('locationId', 'name district');
    res.json({ success: true, count: alarms.length, data: alarms });
  } catch (error) {
    next(error);
  }
};

// @desc    Enable alarm manually
// @route   POST /api/alarm/enable
// @access  Private (Admin/Officer)
exports.enableAlarm = async (req, res, next) => {
  try {
    const { locationId, type, volume } = req.body;
    
    let alarm = await Alarm.findOne({ locationId });
    if (!alarm) {
      alarm = await Alarm.create({ locationId, status: 'Active', type, volume, activatedBy: req.user._id, activatedAt: Date.now() });
    } else {
      alarm.status = 'Active';
      alarm.type = type || alarm.type;
      alarm.volume = volume || alarm.volume;
      alarm.activatedBy = req.user._id;
      alarm.activatedAt = Date.now();
      await alarm.save();
    }

    // Trigger physical sirens via socket
    if (req.io) {
      req.io.to(locationId.toString()).emit('siren_activated', alarm);
    }

    res.json({ success: true, data: alarm });
  } catch (error) {
    next(error);
  }
};

// @desc    Disable alarm
// @route   POST /api/alarm/disable
// @access  Private (Admin/Officer)
exports.disableAlarm = async (req, res, next) => {
  try {
    const { locationId } = req.body;
    const alarm = await Alarm.findOneAndUpdate({ locationId }, { status: 'Inactive' }, { new: true });
    
    if (req.io && alarm) {
      req.io.to(locationId.toString()).emit('siren_deactivated', alarm);
    }

    res.json({ success: true, data: alarm });
  } catch (error) {
    next(error);
  }
};

// @desc    Test alarm
// @route   POST /api/alarm/test
// @access  Private (Admin)
exports.testAlarm = async (req, res, next) => {
  try {
    const { locationId } = req.body;
    // Broadcast test signal
    if (req.io) {
      req.io.to(locationId.toString()).emit('siren_test', { message: 'TESTING EMERGENCY SIRENS' });
    }
    res.json({ success: true, message: 'Test signal dispatched' });
  } catch (error) {
    next(error);
  }
};
