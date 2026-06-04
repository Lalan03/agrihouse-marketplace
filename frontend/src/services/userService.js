import API from "./api";

export const getFarmerDashboard =
  async () => {
    const response =
      await API.get(
        "/dashboard/farmer"
      );

    return response.data;
  };

export const getMyProducts =
  async () => {
    const response =
      await API.get(
        "/products/farmer/my-products"
      );

    return response.data;
  };