
const BASE_URL = "https://jsonplaceholder.typicode.com";

// GET: Fetch 10 posts
export async function getPosts() {
    const response = await fetch(`${BASE_URL}/posts?_limit=10`);

    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }

    return await response.json();
}

// POST: Create a new post
export async function createPost(post) {
    const response = await fetch(`${BASE_URL}/posts`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(post)
    });

    if (!response.ok) {
        throw new Error("Failed to create post");
    }

    return await response.json();
}

// PUT: Update a post
export async function updatePost(id, post) {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(post)
    });

    if (!response.ok) {
        throw new Error("Failed to update post");
    }

    return await response.json();
}

// DELETE: Delete a post
export async function deletePost(id) {
    const response = await fetch(`${BASE_URL}/posts/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete post");
    }

    return true;
}
