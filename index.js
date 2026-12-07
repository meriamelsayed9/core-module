// //1
// console.log({
//     File: __filename,
//     Dir: __dirname
// });


// ///2
// const path = require("path");
// console.log(path.basename('E:\\Route\\js\\Assigment2\\index.js'));

// //3
// const obj = {
//     dir: "/folder",
//     name: "app",
//     ext: ".js"
// };

// console.log(path.join(obj.dir, obj.name + obj.ext));

// ///4
// console.log(path.extname('E:\\Route\\js\\Assigment2\\index.js'));

// ///5
// const parsed = path.parse('E:\\Route\\js\\Assigment2\\index.js');

// console.log({
//     Name: parsed.name,
//     Ext: parsed.ext
// });

// ////6
// console.log(path.isAbsolute('E:\\Route\\js\\Assigment2\\index.js'));

// // //7
// console.log(path.join("src", "components", "App.js"));

// ///8
// console.log(path.resolve("./index.js"));

// ////9
// console.log(path.join("/folder1", "folder2/file.txt"));

// ///10
// const fs = require("fs");
// const os = require("os");
// fs.unlink("./file.txt", (err) => {
//     if (err) {
//         console.log(err.message);
//     } else {
//         console.log("file.txt is deleted.");
//     }
// });

// ///11
// if (!fs.existsSync("newFolder")) {
//     fs.mkdirSync("newFolder");
//     console.log("Success");
// } else {
//     console.log("Folder already exists");
// }

// //12
// const EventEmitter = require("events");
// const emitter = new EventEmitter();

// emitter.on("start", () => {
//     console.log("Welcome event triggered!");
// });

// emitter.emit("start");

// //13
// emitter.on("login", (username) => {
//     console.log(`User logged in: ${username}`);
// });

// emitter.emit("login", "Ahmed");

// //14
// const content = fs.readFileSync("./notes.txt", "utf8");

// console.log("The file content =>", content);

// //15
// fs.writeFile("./async.txt", "Async save", (err) => {
//     if (err) {
//         console.log(err.message);
//     } else {
//         console.log("File saved.");
//     }
// });

// //16
// console.log(fs.existsSync("./newFolder"));

// //17
// console.log({
//     Platform: os.platform(),
//     Arch: os.arch()
// });

// //18
// const reader = fs.createReadStream("./big.txt", {
//     encoding: "utf8"
// });

// reader.on("data", (chunk) => {
//     console.log(chunk);
// });

// reader.on("end", () => {
//     console.log("Finished.");
// });


// //19

// const readStream = fs.createReadStream("./source.txt");
// const writeStream = fs.createWriteStream("./dest.txt");

// readStream.pipe(writeStream);

// writeStream.on("finish", () => {
//     console.log("File copied using streams");
// });


// //20

// const { pipeline } = require("stream");

// pipeline(
//     fs.createReadStream("./data.txt"),
//     zlib.createGzip(),
//     fs.createWriteStream("./data.txt.gz"),
//     (err) => {
//         if (err) {
//             console.log(err);
//         } else {
//             console.log("Compression completed.");
//         }
//     }
// );

//===================== part 2 ===========================
// const http = require("http");
// const fs = require("fs");

// const PORT = 3000;

// function readUsers() {
//     return JSON.parse(fs.readFileSync("users.json", "utf8"));
// }

// function saveUsers(users) {
//     fs.writeFileSync("users.json", JSON.stringify(users, null, 2));
// }

// const server = http.createServer((req, res) => {

//     res.setHeader("Content-Type", "application/json");

//     // GET all users
//     if (req.method === "GET" && req.url === "/user") {

//         const users = readUsers();

//         return res.end(JSON.stringify(users));
//     }

//     // GET user by id

//     if (req.method === "GET" && req.url.startsWith("/user/")) {

//         const id = Number(req.url.split("/")[2]);

//         const users = readUsers();

//         const user = users.find(user => user.id === id);

//         if (!user) {
//             return res.end(JSON.stringify({
//                 message: "User not found."
//             }));
//         }

//         return res.end(JSON.stringify(user));
//     }

//     // add user

//     if (req.method === "POST" && req.url === "/user") {

//         let body = "";

//         req.on("data", chunk => {
//             body += chunk;
//         });

//         req.on("end", () => {

//             const users = readUsers();

//             const newUser = JSON.parse(body);

//             const emailExists = users.find(
//                 user => user.email === newUser.email
//             );

//             if (emailExists) {
//                 return res.end(JSON.stringify({
//                     message: "Email already exists."
//                 }));
//             }

//             newUser.id = users.length
//                 ? users[users.length - 1].id + 1
//                 : 1;

//             users.push(newUser);

//             saveUsers(users);

//             return res.end(JSON.stringify({
//                 message: "User added successfully."
//             }));
//         });

//         return;
//     }

  
//     // update  user
//     if (req.method === "PATCH" && req.url.startsWith("/user/")) {

//         const id = Number(req.url.split("/")[2]);

//         let body = "";

//         req.on("data", chunk => {
//             body += chunk;
//         });

//         req.on("end", () => {

//             const users = readUsers();

//             const index = users.findIndex(user => user.id === id);

//             if (index === -1) {
//                 return res.end(JSON.stringify({
//                     message: "User ID not found."
//                 }));
//             }

//             const updates = JSON.parse(body);

//             users[index] = {
//                 ...users[index],
//                 ...updates
//             };

//             saveUsers(users);

//             return res.end(JSON.stringify({
//                 message: "User updated successfully."
//             }));
//         });

//         return;
//     }

//     // delete user
//     if (req.method === "DELETE" && req.url.startsWith("/user/")) {

//         const id = Number(req.url.split("/")[2]);

//         const users = readUsers();

//         const index = users.findIndex(user => user.id === id);

//         if (index === -1) {
//             return res.end(JSON.stringify({
//                 message: "User ID not found."
//             }));
//         }

//         users.splice(index, 1);

//         saveUsers(users);

//         return res.end(JSON.stringify({
//             message: "User deleted successfully."
//         }));
//     }

//  // route not found
//     res.statusCode = 404;

//     res.end(JSON.stringify({
//         message: "Route not found."
//     }));

// });

// server.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
// });




//================  bouns  =================


var findKthPositive = function(arr, k) {
    let current = 1;
    let i = 0;

    while (k > 0) {
        if (i < arr.length && arr[i] === current) {
            i++;
        } else {
            k--;
            if (k === 0) return current;
        }

        current++;
    }
};

console.log(findKthPositive([2,3,4,7,11], 5));


//2

var findKthPositive = function(arr, k) {

    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {

        let mid = Math.floor((left + right) / 2);

        let missing = arr[mid] - (mid + 1);

        if (missing < k) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return left + k;
};

console.log(findKthPositive([1,2,3,4], 2));