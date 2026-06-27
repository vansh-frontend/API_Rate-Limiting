const btn = document.getElementById("btn");
const posts = document.getElementById("posts");

btn.addEventListener("click", async () => {

    posts.innerHTML = "Loading...";

    try {

        const response = await fetch("/posts");

        const data = await response.json();

        if (!response.ok) {
            posts.innerHTML = `<h3>${data.message}</h3>`;
            return;
        }

        posts.innerHTML = "";

        data.forEach(post => {

            posts.innerHTML += `
                <div class="card">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            `;

        });

    } catch {

        posts.innerHTML = "Something went wrong.";

    }

});