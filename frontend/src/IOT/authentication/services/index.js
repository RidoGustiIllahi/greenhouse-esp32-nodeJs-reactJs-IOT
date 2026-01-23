import axios from "axios";

const API_URL = "http://10.110.88.58:3001/user";

export const login = async (username, password) => {
  const res = await axios.get(API_URL);

  const user = res.data.find((u) => u.username === username && u.password === password);

  if (!user) {
    throw new Error("Username atau password salah");
  }

  // simpan user login ke localStorage
  sessionStorage.setItem("user", JSON.stringify(user));

  return user;
};

export const getCurrentUser = () => {
  return JSON.parse(sessionStorage.getItem("user"));
};

export const logout = () => {
  sessionStorage.removeItem("user");
};

export const isAuthenticated = () => {
  return !!sessionStorage.getItem("user");
};
