const express=require("express");
const app=express();
const port=8080;
const path =require("path");
const { v4 : uuidv4 } = require('uuid');
uuidv4();

const methodOverride = require("method-override");
app.use(methodOverride("_method"));

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts =[
    {
        id:uuidv4(),
        username: "khyati",
        content: "This is the content of my first post."
    },
    {
        id:uuidv4(),
        username: "john",
        content: "This is the content of John's post."
    },
    {
        id:uuidv4(),
        username: "jane",
        content: "This is the content of Jane's post."
    },
];

app.get("/posts",(req,res)=>{
    res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => { //get store data in res.params
    res.render("new.ejs");
});

app.post("/posts", (req, res) => { //post store data in req.body
    const { username, content } = req.body;
    let newid=uuidv4();
    posts.push({ id : newid, username, content });
    res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    if (!post) return res.status(404).send("Post not found");
    res.render("show.ejs", { post });

});

app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newcontent = req.body.content;
    let newusername = req.body.username;
    const post = posts.find((p) => p.id === id);
    if (!post) return res.status(404).send("Post not found");
    post.content = newcontent;
    post.username = newusername;

    res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    if (!post) return res.status(404).send("Post not found");
    res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter(p => p.id !== id);
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});