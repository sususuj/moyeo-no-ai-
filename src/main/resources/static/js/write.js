document.querySelector("#post-form").addEventListener("submit", (event) => {
  event.preventDefault();

  // TODO: POST /api/posts
  // 실패하면 #title-error, #content-error, #form-error에 이유를 보여 준다.

  location.href = "index.html";
});
