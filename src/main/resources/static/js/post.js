const postId = Number(new URLSearchParams(location.search).get("id"));

function renderPost(post) {
  document.title = `${post.title} - moyeo`;
  document.querySelector("#post-title").textContent = post.title;
  document.querySelector("#post-nickname").textContent = post.nickname;
  document.querySelector("#post-date").textContent = formatDate(post.createdAt);
  document.querySelector("#post-content").textContent = post.content;
  document.querySelector("#edit-link").href = `edit.html?id=${post.id}`;
  // TODO: 수정·삭제 버튼(#edit-link, #delete-post)은 본인 글에서만 보이게 한다.
}

function renderComments(comments) {
  document.querySelector("#comment-count").textContent = comments.length;
  document.querySelector("#comment-list").replaceChildren(...comments.map((comment) => {
    // TODO: 삭제 버튼은 본인 댓글에서만 보이게 한다.
    const deleteButton = createEl("button", "link-button", "삭제");
    deleteButton.type = "button";
    deleteButton.addEventListener("click", () => deleteComment(comment.id));

    const top = createEl("div", "comment-top");
    top.append(
      createEl("strong", "", comment.nickname),
      createEl("span", "meta", formatDate(comment.createdAt)),
      deleteButton,
    );
    const item = createEl("li");
    item.append(top, createEl("div", "comment-body", comment.content));
    return item;
  }));
}

function deleteComment(commentId) {
  if (!confirm("댓글을 삭제할까요?")) return;
  // TODO: DELETE /api/comments/{commentId}
}

document.querySelector("#delete-post").addEventListener("click", () => {
  if (!confirm("게시글을 삭제할까요? 댓글도 함께 삭제돼요.")) return;
  // TODO: DELETE /api/posts/{postId}
  location.href = "index.html";
});

document.querySelector("#comment-form").addEventListener("submit", (event) => {
  event.preventDefault();
  // TODO: POST /api/posts/{postId}/comments
  // 실패하면 #comment-error에 이유를 보여 준다.
});

// TODO: GET /api/posts/{postId}
renderPost(MOCK_POSTS.find((post) => post.id === postId) ?? MOCK_POSTS[0]);

// TODO: GET /api/posts/{postId}/comments
renderComments(MOCK_COMMENTS);
