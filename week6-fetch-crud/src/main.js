
import "./style.css";
import { api } from "./http.js";

// Get HTML elements
const postsContainer = document.getElementById("posts-container");
const status = document.getElementById("status");
const postForm = document.getElementById("post-form");
const titleInput = document.getElementById("post-title");
const bodyInput = document.getElementById("post-body");
const userFilter = document.getElementById("user-filter");

// Application state
let posts = [];

// Display posts on the page
function renderPosts() {
  postsContainer.innerHTML = "";

  if (posts.length === 0) {
    status.textContent = "No posts found.";
    return;
  }

  status.textContent = `${posts.length} posts found.`;

  posts.forEach((post) => {
    const card = document.createElement("article");

    card.className =
      "bg-white p-5 rounded-lg shadow hover:shadow-md transition";

    // Create title
    const title = document.createElement("h2");
    title.className = "text-xl font-bold text-blue-700 mb-3";
    title.textContent = post.title;

    // Create body
    const body = document.createElement("p");
    body.className = "text-gray-600 mb-4";
    body.textContent = post.body;

    // Create user information
    const user = document.createElement("p");
    user.className = "text-sm text-gray-400 mb-4";
    user.textContent = `User ID: ${post.userId}`;

    // Create Edit button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.dataset.action = "edit";
    editButton.dataset.id = post.id;
    editButton.className =
      "bg-yellow-500 text-white px-4 py-2 rounded mr-2 hover:bg-yellow-600";

    // Create Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = post.id;
    deleteButton.className =
      "bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700";

    // Add elements to card
    card.append(title, body, user, editButton, deleteButton);

    // Add card to the page
    postsContainer.appendChild(card);
  });
}

// GET: Load posts
async function loadPosts() {
  status.textContent = "Loading posts...";
  postsContainer.innerHTML = "";

  try {
    const userId = userFilter.value;

    if (userId === "all") {
      posts = await api.getPosts();
    } else {
      posts = await api.getPostsByUser(userId);
    }

    renderPosts();
  } catch (error) {
    status.textContent = `Error loading posts: ${error.message}`;
  }
}

// POST: Create a new post
postForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const newPost = {
    title: titleInput.value.trim(),
    body: bodyInput.value.trim(),
    userId: 1,
  };

  if (!newPost.title || !newPost.body) {
    alert("Please fill in all fields.");
    return;
  }

  status.textContent = "Creating post...";

  try {
    const createdPost = await api.createPost(newPost);

    // Add returned post to the top of state
    posts.unshift(createdPost);

    // Show the new post even if another user was selected
    userFilter.value = "all";

    renderPosts();

    postForm.reset();

    status.textContent = "Post created successfully!";
  } catch (error) {
    status.textContent = `Error creating post: ${error.message}`;
  }
});

// FILTER: Load posts when user selection changes
userFilter.addEventListener("change", () => {
  loadPosts();
});

// EDIT and DELETE: Handle button clicks
postsContainer.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const id = Number(button.dataset.id);
  const action = button.dataset.action;

  // Find the selected post
  const selectedPost = posts.find((post) => post.id === id);

  if (!selectedPost) return;

  // PATCH: Edit post title
  if (action === "edit") {
    const newTitle = prompt(
      "Enter the new post title:",
      selectedPost.title
    );

    if (newTitle === null) return;

    if (!newTitle.trim()) {
      alert("Title cannot be empty.");
      return;
    }

    status.textContent = "Updating post...";

    try {
      const updatedPost = await api.updatePost(id, newTitle.trim());

      // Update application state
      posts = posts.map((post) =>
        post.id === id
          ? { ...post, title: updatedPost.title }
          : post
      );

      renderPosts();

      status.textContent = "Post updated successfully!";
    } catch (error) {
      status.textContent = `Error updating post: ${error.message}`;
    }
  }

  // DELETE: Delete post
  if (action === "delete") {
    const confirmed = confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmed) return;

    status.textContent = "Deleting post...";

    try {
      await api.deletePost(id);

      // Remove only after successful server response
      posts = posts.filter((post) => post.id !== id);

      renderPosts();

      status.textContent = "Post deleted successfully!";
    } catch (error) {
      status.textContent = `Error deleting post: ${error.message}`;
    }
  }
});

// Start the application
loadPosts();
