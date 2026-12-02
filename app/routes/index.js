import enquiryRoutes from "./enquiry.routes.js";

const routes = (app) => {
  app.use("/api/v1/enquiries", enquiryRoutes);
};

export default routes;
