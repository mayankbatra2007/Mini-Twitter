const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

let posts = [
    {
        id: uuidv4(),
        username: "Mayank",
        content: "Starting my Mini Twitter project using Express and EJS!"
    },
    {
        id: uuidv4(),
        username: "Alex",
        content: "Learning RESTful APIs is fun."
    },
    {
        id: uuidv4(),
        username: "Sam",
        content: "Today I learned how routes work in Express."
    }
];
app.get("/", (req, res) => {
    res.redirect("/posts");
});
// Index Route - All Posts
app.get("/posts", (req, res) => {
    res.render("posts/index.ejs", { posts });
});

// New Post Form route
app.get("/posts/new", (req, res) => {
    res.render("posts/new.ejs");
});

// Create new Post
app.post("/posts", (req, res) => {
    let { username, content } = req.body;

    let newPost = {
        id: uuidv4(),
        username: username,
        content: content
    };

    posts.push(newPost);
    res.redirect("/posts");
});

// Dynamic Route for Specific Post
app.get("/posts/:id", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);

    if(!post){
        return res.send("Post Not Found");
    }

    res.render("posts/show.ejs", { post });
});

// Edit Route - Edit Post
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => p.id === id);
    if(!post){
        return res.send("Post Not Found");
    }
    res.render("posts/edit.ejs",  { post });
});
// Update : Patch Route
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let { username, content } = req.body;

    let post = posts.find((p) => p.id === id);

    if(!post){
        return res.send('Post Not Found');
    }

    post.username = username;
    post.content = content;

    res.redirect("/posts");
});

// Delete Route
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => p.id !== id);
    res.redirect("/posts");
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
