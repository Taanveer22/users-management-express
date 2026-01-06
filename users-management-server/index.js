const express = require("express");
// middleware required
const cors = require("cors");
const app = express();
const port = process.env.PORT || 5000;

// middleware use
app.use(cors());
app.use(express.json());

const usersData = [
  { id: 1, name: "shakib", email: "shakib75@gmail.com" },
  { id: 2, name: "tamim", email: "tamim28@gmail.com" },
  { id: 3, name: "mushi", email: "mushi15@gmail.com" },
];

// get() method
app.get("/", (req, res) => {
  res.send("users management server is running");
});

// get() method
app.get("/users", (req, res) => {
  res.send(usersData);
});

// post() method
app.post("/users", (req, res) => {
  console.log("post api hitting in the server");
  console.log(req.body);
  const newUser = req.body;
  newUser.id = usersData.length + 1;
  usersData.push(newUser);
  res.send(newUser);
});

// listen() method
app.listen(port, () => {
  console.log(`users management server is running on port no : ${port}`);
});
