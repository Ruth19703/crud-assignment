
import {
    getPosts,
    createPost,
    updatePost,
    deletePost
} from "./http.js";

const postsContainer = document.getElementById("posts-container");
const status = document.getElementById("status");
const postForm = document.getElementById("post-form");

let posts = [];

// Display posts on the browser
function displayPosts() {
    postsContainer.innerHTML = "";

    posts.forEach((post) => {
        const postCard = document.createElement("div");

        postCard.className =
            "bg-white p-5 rounded-lg shadow hover:shadow-md";

        postCard.innerHTML = `
            <h3 class="text-lg font-bold mb-3">
                ${post.title}
            </h3>

            <p class="text-gray-600 mb-5">
                ${post.body}
            </p>

            <div class="flex gap-3">
                <button
                    class="edit-btn bg-yellow-500 text-white px-4 py-2 rounded"
                    data-id="${post.id}"
                >
                    Edit
                </button>

                <button
                    class="delete-btn bg-red-600 text-white px-4 py-2 rounded"
                    data-id="${post.id}"
                >
                    Delete
                </button>
            </div>
        `;

        postsContainer.appendChild(postCard);
    });
}

// Fetch posts when the page loads
async function loadPosts() {
    try {
        status.textContent = "Loading posts...";

        posts = await getPosts();

        displayPosts();

        status.textContent = `${posts.length} posts loaded successfully.`;

    } catch (error) {
        status.textContent = "Failed to load posts.";
        console.error(error);
    }
}

// Create a new post
postForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const title = document.getElementById("post-title").value;
    const body = document.getElementById("post-body").value;

    try {
        const newPost = await createPost({
            title,
            body,
            userId: 1
        });

        posts.unshift(newPost);

        displayPosts();

        status.textContent = "Post created successfully.";

        postForm.reset();

    } catch (error) {
        status.textContent = "Failed to create post.";
        console.error(error);
    }
});

// Edit and Delete posts
postsContainer.addEventListener("click", async (event) => {

    const id = Number(event.target.dataset.id);

    if (!id) return;

    // Edit post
    if (event.target.classList.contains("edit-btn")) {

        const post = posts.find((item) => item.id === id);

        const newTitle = prompt("Enter new title:", post.title);

        if (newTitle === null || !newTitle.trim()) return;

        const newBody = prompt("Enter new content:", post.body);

        if (newBody === null || !newBody.trim()) return;

        try {
            const updatedPost = await updatePost(id, {
                title: newTitle,
                body: newBody,
                userId: post.userId
            });

            posts = posts.map((item) =>
                item.id === id ? updatedPost : item
            );

            displayPosts();

            status.textContent = "Post updated successfully.";

        } catch (error) {
            status.textContent = "Failed to update post.";
            console.error(error);
        }
    }

    // Delete post
    if (event.target.classList.contains("delete-btn")) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmDelete) return;

        try {
            await deletePost(id);

            posts = posts.filter((item) => item.id !== id);

            displayPosts();

            status.textContent = "Post deleted successfully.";

        } catch (error) {
            status.textContent = "Failed to delete post.";
            console.error(error);
        }
    }
});

// Start the application
loadPosts();
