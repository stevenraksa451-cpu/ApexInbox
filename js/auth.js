document.getElementById("loginBtn").addEventListener("click", () => {
  localStorage.setItem("apexUser", "connected");
  window.location.href = "dashboard.html";
});
