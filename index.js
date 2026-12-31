import express from "express";
import { users } from "./user.js";
const app = express();
app.use(express.json());

//creating get request to understand query params
app.get("/", (req, res) => {
  console.log(req.query);
  res.send("This is home page");
});

//creating get request to understand authorizations
app.get("/profile", (req, res) => {
  const token = req.headers.authorization;
  console.log(token);
  res.send("Profile data");
});
// to get all user data
app.get("/users", (req, res) => {
  res.send(users);
});
// to get only one user as per id we give
app.get("/users/:id", (req, res) => {
  let id = req.params.id;

  const existingUser = users.find((user) => user.id == id);
  if (!existingUser) {
    res.send("User does  not exist");
  }
  console.log(id, existingUser);
  res.send(existingUser);
});

// creating a post request to understand body and headers
app.post("/", (req, res) => {
  const body = req.body;
  console.log(body);
  console.log(req.headers);
  res.send("successfully registered!!");
});

// listening to server...
app.listen(8000, (req, res) => {
  console.log(`server listening to port: http://localhost:8000`);
});
