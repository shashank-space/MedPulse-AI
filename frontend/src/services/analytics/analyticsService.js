import analyticsApi from "../../api/analyticsApi";

const analyticsService = {
  getOverview: (range) => analyticsApi.getOverview(range),
  getDemandForecast: () => analyticsApi.getDemandForecast(),
  getDiseaseTrends: () => analyticsApi.getDiseaseTrends(),
  getShortageAlerts: () => analyticsApi.getShortageAlerts(),
};

export default analyticsService;
