const POSTS_URL = "https://jsonplaceholder.typicode.com/posts";

function displayPosts(posts) {
  const postList = document.getElementById("post-list");

  if (!postList) {
    return;
  }

  postList.replaceChildren();

  posts.forEach((post) => {
    const listItem = document.createElement("li");
    const title = document.createElement("h1");
    const body = document.createElement("p");

    title.textContent = post.title;
    body.textContent = post.body;

    listItem.append(title, body);
    postList.append(listItem);
  });
}

async function fetchPosts() {
  const postList = document.getElementById("post-list");

  try {
    const response = await fetch(POSTS_URL);
    if (!response.ok) {
      throw new Error(`Posts request failed (${response.status})`);
    }

    const posts = await response.json();
    displayPosts(posts);
  } catch (error) {
    console.error("Unable to load posts:", error);
    if (postList) {
      const message = document.createElement("li");
      message.textContent = "Posts could not be loaded. Please try again later.";
      postList.replaceChildren(message);
    }
  }
}

fetchPosts();
