import express from "express";

const app = express();
const PORT = 8000;

/**
 * This is the middleware we use when we send any data from browser. if we do not use this it will show undefined because the server do not know what type of data we are sending. It is not used to get the response on the browser it is used in backeeend side so the user or client when send the data we can read it.
 */
app.use(express.json())
app.get("/", (req, res) => {
  // res.send("I am on home page");
  res.json({
    name: "Ramesshlal",
    age: 21,
    skills: ["Js", "react", "python"],
  });
});
app.get("/about", (req, res) => {
  res.send("This is about page");
});

app.get("/contact", (req, res) => {
  res.send("I am on Contact page..");
});
app.get("/service", (req, res) => {
  res.send("<h1>Wee are on service page...</h1>");
});

/**
 * Post request is ued to create new data to server
 *
 */
app.post("/", (req, res) => {
  console.log(req.body);
  res.send("Your are successfully registered!!!");
});

//listening server on given port

app.listen(PORT, () => {
  console.log(`Server Listening on port http://localhost:${PORT}`);
});
