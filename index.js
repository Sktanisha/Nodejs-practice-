import { error } from "console"
import fs from "fs"
import http from "http";

/* fs.writeFile("newfile.txt", "hello node js server" , (error)=>{
    console.log(error)
})


fs.readFile("newfile.txt", "utf-8", (error ,data)=>{
    if(error){
        console.log(error)
    }else{
        console.log(data)
    }
}) */

let server = http.createServer((req, res) => {
    let users = [
        {
            name: "john Doe",
            age: 30,
            city: "New York"
        },
        {
            name: "jane",
            age: 30,
            city: "New York"
        },
    ]

    if (req.method === "GET" && req.url === "/users") {
        res.write(JSON.stringify(users));
        res.end()
        console.log(req)
    }else{
        res.end("Only GET method is supported");
    }

})

server.listen(8080, () => {
    console.log("Server is running on http://localhost:8080");
})