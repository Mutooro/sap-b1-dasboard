const cron = require('node-cron');
const { B1AuthService } = require('../services/b1/auth');
const { b1Service } = require('../services/b1/ServiceLayer');
const b1Config = require('../config/b1');

/**
 * Keep B1 session alive by refreshing before timeout
 * B1 sessions expire after ~30 minutes of inactivity
 */
const sessionRefreshJob = cron.schedule('*/25 * * * *', async () => {
  if (b1Service.isAuthenticated()) {
    const inactive = Date.now() - b1Service.lastActivity;
    if (inactive > 20 * 60 * 1000) { // 20 minutes
      console.log('\u26A0 B1 session idle, refreshing...');
      try {
        await B1AuthService.refresh();
      } catch (error) {
        console.error('\u274C Session refresh failed:', error.message);
      }
    }
  }
}, {
  scheduled: false,
});

module.exports = { sessionRefreshJob };
