document.querySelector("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();

  // TODO: POST /api/login
  // 실패하면 #form-error에 이유를 보여 준다.

  location.href = "index.html";
});
