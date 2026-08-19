interface User {
  id?: string;
  name: string;
  email: string;
  password: string;
  cart?: string[];
  orders?: string[];
  reviews?: string[];
}

const API_URL = "http://localhost:5173";

export const getUsers = async () => {
  const response = await fetch(`${API_URL}/users`);
  return response.json();
};

export const getUser = async (id: string) => {
  const response = await fetch(`${API_URL}/users/${id}`);
  return response.json();
};

export const createUser = async (user: User) => {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return response.json();
};

export const updateUser = async (id: string, user: User) => {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return response.json();
};

export const deleteUser = async (id: string) => {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });
  return response.json();
};

export const loginUser = async (email: string, password: string) => {
  const res = await fetch(
    `${API_URL}/users?email=${email}&password=${password}`,
    {
      headers: { "Content-Type": "application/json" },
    },
  );
  const users = await res.json();
  return users[0] ?? null;
};

export const registerUser = async (user: User) => {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return response.json();
};

export const logoutUser = async () => {
  const response = await fetch(`${API_URL}/users/logout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });
  return response.json();
};
