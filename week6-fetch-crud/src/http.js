
const BASE_URL = "https://jsonplaceholder.typicode.com";

// Reusable request helper
async function request(endpoint, options = {}) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,

    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },

    // Stop requests after 8 seconds
    signal: AbortSignal.timeout(8000),
  });

  // Check whether the request was successful
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  // DELETE and other requests may return no content
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// API methods
export const api = {
  // GET: Fetch all posts
  getPosts() {
    return request("/posts?_limit=10");
  },

  // GET: Fetch posts by user
  getPostsByUser(userId) {
    const params = new URLSearchParams({
      userId: userId,
    });

    return request(`/posts?${params.toString()}`);
  },

  // POST: Create a new post
  createPost(post) {
    return request("/posts", {
      method: "POST",
      body: JSON.stringify(post),
    });
  },

  // PATCH: Update post title
  updatePost(id, title) {
    return request(`/posts/${id}`, {
      method: "PATCH",
      body: JSON.stringify({
        title: title,
      }),
    });
  },

  // DELETE: Remove a post
  deletePost(id) {
    return request(`/posts/${id}`, {
      method: "DELETE",
    });
  },
};
