// const names = require("./names.js");
// const {SayHi} = require("./functions.js");


// // console.log("Hello");
// // console.log(__dirname);
// // console.log(__filename);

// SayHi(names.name1);
// SayHi(names.name2);

// const http = require("http");
// const server = http.createServer((req,res) => {
//     if(req.url === "/"){
//         res.end("Welcome to our home page");
//     }
//     if(req.url === "/about"){
//         res.end("Here is our about page");
//     }
//     res.end("Hello World");
// })

// server.listen(5000, () => {
//     console.log("server is listening on port 5000");
// });


const express = require("express");
const Posts = require("./models.js");
const databaseConnect = require("./database.js");
const app = express();
app.use(express.json()); //middleware to parse JSON data for POST requests

//Listen on port 5000 Server
app.listen(5000, () => {
    console.log("server is listening on port 5000");
});

app.get("/", async (req, res) => {
  res.send("Welcome to our home page");
});

// GET all posts
app.get("/posts", async (req, res) => {
  const posts = await Posts.find();
  res.json(posts);
});

// GET one post
app.get("/posts/:id", async (req, res) => {
  const post = await Posts.findById(req.params.id);
  res.json(post);
});

// POST create a post
app.post("/posts", async (req, res) => {
  const post = await Posts.create(req.body);
  res.status(201).json(post);
});

// DELETE a post
app.delete("/posts/:id", async (req, res) => {
  await Posts.findByIdAndDelete(req.params.id);
  res.json({ message: "Post deleted" });
});


// PUT update a post
app.put("/posts/:id", async (req, res) => {
  const post = await Posts.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(post);
});

databaseConnect();

