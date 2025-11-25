// npm - global command, comes with node
// npm -- version

// local dependency - use it only in this particular project
// npm i <packageName>

// global dependency - use it in any project
// npm install -g <packageName>
// sudo npm install -g <packageName> (mac)

// package. json - manifest file (stores important info about project/package)'
// manual approach (create package. json in the root, create properties etc)
// npm init (step by step, press enter to skip)
// npm init -y (everything default)

// const http=require('http');
// const sever=http.createServer((req,res)=>{
//     if(req.url==='/'){
//         res.end("Hello World from home side");
//     }
//     else if(req.url==='/about'){
//     res.end("Hello World");
//     }
//     res.end(`
//         <h1>Oops!</h1>
//         <p>We cant seem to find the page you are looking for</p>
//         <a href="/">back to home</a>
//         `)
// })
// sever.listen(5000);
const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end("Hello World from home side");
    } 
    else if (req.url === '/about') {
        res.end("Hello World");
    } 
    else {
        res.end(`
            <h1>Oops!</h1>
            <p>We can't seem to find the page you are looking for</p>
            <a href="/">back to home</a>
        `);
    }
});

server.listen(5000);
