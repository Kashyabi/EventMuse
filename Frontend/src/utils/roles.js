// EventMuse has two roles: "user" (event planner) and "admin".
export const homePathFor = (role) => (role === "admin" ? "/admin" : "/dashboard");
