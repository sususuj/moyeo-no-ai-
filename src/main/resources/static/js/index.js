const PAGE_SIZE = 10;

function renderPosts(posts) {
  document.querySelector("#empty").hidden = posts.length > 0;
  document.querySelector("#post-list").replaceChildren(...posts.map((post) => {
    const link = createEl("a");
    link.href = `post.html?id=${post.id}`;
    link.append(
      createEl("span", "post-title", post.title),
      createEl("span", "meta", `${post.nickname} · ${formatDate(post.createdAt)}`),
    );
    const item = createEl("li");
    item.append(link);
    return item;
  }));
}

// page는 API와 똑같이 0부터 시작하고, 화면에는 1부터 보여 준다.
function renderPagination(page, totalPages) {
  document.querySelector("#pagination").replaceChildren(
    ...Array.from({ length: totalPages }, (_, i) => {
      const link = createEl("a", "", i + 1);
      link.href = `index.html?page=${i}`;
      if (i === page) link.setAttribute("aria-current", "page");
      return link;
    }));
}

const page = Number(new URLSearchParams(location.search).get("page") ?? 0);

// TODO: GET /api/posts?page=0
renderPosts(MOCK_POSTS.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE));
renderPagination(page, Math.ceil(MOCK_POSTS.length / PAGE_SIZE));
