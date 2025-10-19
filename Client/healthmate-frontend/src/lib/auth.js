export const setAuth = (token) => localStorage.setItem("hm_token", token);
export const isAuthed = () => !!localStorage.getItem("hm_token");
export const logout = () => {
  localStorage.removeItem("hm_token");
  window.location.href = "/login";
};