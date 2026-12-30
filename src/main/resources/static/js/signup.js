document.querySelector("#signup-form").addEventListener("submit", (event) => {
  event.preventDefault();

  // TODO: POST /api/members
  // 실패하면 #email-error, #password-error, #nickname-error, #form-error에 이유를 보여 준다.

  // 가입에 성공했을 때의 화면
  document.querySelector("#signup-panel").hidden = true;
  document.querySelector("#signup-done").hidden = false;
});
