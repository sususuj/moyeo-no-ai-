const postId = Number(new URLSearchParams(location.search).get("id"));
const postUrl = `post.html?id=${postId}`;

function fillForm(post) {
  document.querySelector("#title").value = post.title;
  document.querySelector("#content").value = post.content;
}

document.querySelector("#cancel").href = postUrl;

// TODO: GET /api/posts/{postId}
fillForm(MOCK_POSTS.find((post) => post.id === postId) ?? MOCK_POSTS[0]);

document.querySelector("#post-form").addEventListener("submit", (event) => {
  event.preventDefault();

  // TODO: PATCH /api/posts/{postId}
  // 실패하면 #title-error, #content-error, #form-error에 이유를 보여 준다.

  location.href = postUrl;
});
