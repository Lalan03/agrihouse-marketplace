import API from "./api";

/* ==========================
   Dashboard
========================== */

export const getAdminDashboard =
  async () => {
    const response =
      await API.get(
        "/admin/dashboard"
      );

    return response.data;
  };

/* ==========================
   Users
========================== */

export const getUsers =
  async () => {
    const response =
      await API.get(
        "/users"
      );

    return response.data;
  };

export const deleteUser =
  async (id) => {
    const response =
      await API.delete(
        `/users/${id}`
      );

    return response.data;
  };

/* ==========================
   Products
========================== */

export const getProducts =
  async () => {
    const response =
      await API.get(
        "/products"
      );

    return response.data;
  };

export const getProductById =
  async (id) => {
    const response =
      await API.get(
        `/products/${id}`
      );

    return response.data;
  };

export const deleteProduct =
  async (id) => {
    const response =
      await API.delete(
        `/products/${id}`
      );

    return response.data;
  };

/* ==========================
   Reports
========================== */

export const getReports =
  async () => {
    const response =
      await API.get(
        "/admin/reports"
      );

    return response.data;
  };