

const dashboardService = require('../services/dashboard.service');

const getDashboard = async (req, res) => {
  try {
    const data = await dashboardService.getDashboardData();
    res.status(200).json({
        success: true,
        data,
    });
  } catch (error) {
    res.status(500).json({
        success: false,
        message: "Error fetching dashboard data",
        error: error.message,
    })
  }
};



module.exports = {
    getDashboard,
};