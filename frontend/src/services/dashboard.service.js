import api from "./api";

const dashboardService = {
  getDashboard: async () => {
    const res = await api.get("/dashboard");
    return res.data;
  },
};

export default dashboardService;