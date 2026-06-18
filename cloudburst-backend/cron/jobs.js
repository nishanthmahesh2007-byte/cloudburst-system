const cron = require('node-cron');
const Alert = require('../models/Alert');

// Scheduled job to clean up old inactive alerts (runs every midnight)
cron.schedule('0 0 * * *', async () => {
  try {
    console.log('Running daily cleanup cron job...');
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    
    const result = await Alert.deleteMany({
      isActive: false,
      createdAt: { $lt: thirtyDaysAgo }
    });
    
    console.log(`Cleanup complete: Removed ${result.deletedCount} old inactive alerts.`);
  } catch (error) {
    console.error('Error running cleanup job:', error);
  }
});

// Scheduled job to trigger prediction generation simulation (runs every 15 minutes)
cron.schedule('*/15 * * * *', async () => {
  try {
    console.log('Running ML prediction generation simulation...');
    // In a real system, this would call an external ML Python microservice
    // and store the predictions in the DB.
  } catch (error) {
    console.error('Error running prediction job:', error);
  }
});
