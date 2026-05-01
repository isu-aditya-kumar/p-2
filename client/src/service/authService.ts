import api from "./api";

const authService = {
  login: (loginData: {
    email: string;
    password: string;
    remember: boolean;
  }) => {
    return api.post("/auth/login", loginData);
  },

  register: (userData: {
    fname: string;
    lname: string;
    email: string;
    password: string;
  }) => {
    return api.post("/auth/register", userData);
  },

  logout: () => {
    return api.post("/auth/logout");
  },
};

export default authService;
