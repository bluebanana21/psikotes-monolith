/// <reference types="vite/client" />

const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
const host = window.location.host;

export const wsURL = `${protocol}//${host}/ws`;
function setUser(setUserResponse: any) {
  fetch(`/api/get-users/${localStorage.getItem("userId")}`)
    .then((res) => res.json())
    .then((data) => {
      setUserResponse(data);
    })
    .catch((error) => console.error(`error fetching data: `, error));
}
