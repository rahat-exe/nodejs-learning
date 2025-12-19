import { createServer } from "http";
import { stringify } from "querystring";
const PORT = process.env.PORT;

const users = [
  { id: 1, name: "Rahat" },
  { id: 2, name: "Ruhul" },
  { id: 3, name: "Raja" },
];

// Logger middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};
// JSON middleware
const jsonMiddleWare = (req, res, next) => {
  res.setHeader("Content-Type", "aplication/json");
  next();
};
// Route handler for /api/users
const getUsersHandler = (req, res) => {
  res.write(JSON.stringify(users));
  res.end();
};
// Route handler for id
const getUserById = (req, res) => {
  const id = req.url.split("/")[3];
  // console.log(id);
  const user = users.find((user) => user.id === parseInt(id));
  if (user) {
    res.setHeader("Content-Type", "aplication/json");
    res.write(JSON.stringify(user));
    res.end();
  } else {
    res.setHeader("Content-Type", "aplication/json");
    res.statusCode = 404;
    res.write(JSON.stringify({ message: "User not found" }));
    res.end();
  }
};
// not found handler
const notFoundHandler = (req, res) => {
  res.statusCode = 404;
  res.write(JSON.stringify({ message: "User not found" }));
  res.end();
};

// route handler for POST /api/users
const createUserHandler = (req,res) =>{
    let body = '';
    req.on('data', (chuck)=>{
        body += chuck.toString();
    });
    req.on('end', ()=>{
        const newUser = JSON.parse(body);
        users.push(newUser);
        res.statusCode=201;
        res.write(JSON.stringify(newUser));
        res.end();
    })
}

const server = createServer((req, res) => {
  logger(req, res, () => {
    jsonMiddleWare(req, res, () => {
      if (req.url === "/api/users" && req.method === "GET") {
        getUsersHandler(req, res);
      } else if (
        req.url.match(/\/api\/users\/([0-9]+)/) &&
        req.method === "GET"
      ) {
        getUserById(req, res);
      }else if(req.url === "/api/users" && req.method === "POST"){
        createUserHandler(req, res);
      } else {
        notFoundHandler(req, res);
      }
    });
  });
});
server.listen(PORT, () => {
  console.log(`Server running on Port:${PORT}`);
});

// if (req.url === "/api/users" && req.method === "GET") {
//   res.setHeader("Content-Type", "aplication/json");
//   res.write(JSON.stringify(users));
//   res.end();
// } else if (req.url.match(/\/api\/users\/([0-9]+)/) && req.method === "GET") {
//   const id = req.url.split("/")[3];
//   // console.log(id);
//   const user = users.find((user) => user.id === parseInt(id));
//   if (user) {
//     res.setHeader("Content-Type", "aplication/json");
//     res.write(JSON.stringify(user));
//     res.end();
//   } else {
//     res.setHeader("Content-Type", "aplication/json");
//     res.statusCode = 404;
//     res.write(JSON.stringify({ message: "User not found" }));
//     res.end();
//   }
// } else {
//   res.setHeader("Content-Type", "aplication/json");
//   res.statusCode = 404;
//   res.write(JSON.stringify({ message: "Route not found" }));
//   res.end();
// }
