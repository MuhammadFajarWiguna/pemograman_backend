// 1.
import { error } from "console";
import { write } from "fs";
import http from "http";

const server = http.createServer((req, res) => {
    console.log(req.url);
    console.log(res.statusCode);
    
    const user = [];
    user.push({id:1, nama_jurusan: "PPW"},
              {id:2, nama_jurusan: "PPM"},
              {id:3, nama_jurusan: "PSJ"}
    )
    res.setHeader("Content-Type", "application/json");
    if (req.url === "/data") {
        res.write(JSON.stringify({username:"Adit", pass:"aditaja"}));
        res.end()
    }else if (req.url === "/user") {
        res.write(JSON.stringify({username:"Adit", pass:"aditaja"}));
        res.end()
    }else if (req.url === "/json") {
        res.write(JSON.stringify(user));
        res.end()
    }
    else {
        res.write(JSON.stringify({error: "Page Not Found"}));
        res.end()
    }
});

server.listen(3000,() =>{
    console.log("server berjalan................");
});

