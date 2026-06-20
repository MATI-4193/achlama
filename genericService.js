const API_URL = "http://localhost:3001";

const handle = async (res) => {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Server Error");
  }

  return res.json();
};

export const apiService = {

  // GET ALL
  getAll: async (resource) => {
    const res = await fetch(`${API_URL}/${resource}`);
    return handle(res);
  },

  // GET BY ID
  getById: async (resource, id) => {
    const res = await fetch(`${API_URL}/${resource}/${id}`);
    return handle(res);
  },

  // GET CUSTOM URL
  get: async (url) => {
    const res = await fetch(`${API_URL}/${url}`);
    return handle(res);
  },

  // CREATE (POST)
  create: async (resource, data) => {
    const res = await fetch(`${API_URL}/${resource}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    return handle(res);
  },

  // UPDATE מלא (PUT)
  put: async (url, data = {}) => {
    const res = await fetch(`${API_URL}/${url}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
console.log("in genrserv" +res.text);
    return handle(res);
  }
};