// Select UL
const postList = document.getElementById("post-list");

// DISPLAY POSTS FUNCTION
function displayPosts(posts) {

    posts.forEach(post => {

        // Create elements
        const li = document.createElement("li");
        const title = document.createElement("h1");
        const body = document.createElement("p");

        // Add content
        title.textContent = post.title;
        body.textContent = post.body;

        // Append elements
        li.appendChild(title);
        li.appendChild(body);

        postList.appendChild(li);
    });
}

// FETCH WITH ASYNC/AWAIT
async function fetchPosts() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        const posts = await response.json();

        // Call display function
        displayPosts(posts);

    } catch (error) {
        console.error("Error fetching posts:", error);
    }
}

// RUN FUNCTION
fetchPosts();

const name = "Posts"
console.log(name)

test("fetch function exists", () => {
  expect(typeof fetchPosts).toBe("function");
});

console.log(posts);
console.log("Fetching data...");

async function fetchPosts() {
    try {
        console.log("Fetching posts...");

        const response = await fetch("https://jsonplaceholder.typicode.com/posts");

        console.log("Response received:", response);

        const posts = await response.json();

        console.log("Posts loaded:", posts);

        displayPosts(posts);

    } catch (error) {
        console.error("Error fetching posts:", error);
    }
}