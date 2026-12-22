const http = require('http');
const fs = require('fs');
const path = require('path');

http.createServer((req, res) => {
    let filePath = req.url === '/' ? '/index.html' : req.url;
    filePath = path.join(__dirname, filePath);
    
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end("File not found");
            return;
        }
        res.writeHead(200);
        res.end(content);
    });
}).listen(5500, () => {
    console.log('Server running at http://localhost:5500');
});
const path = require('path');

// قرار دادن این خط قبل از روت‌های API
app.use(express.static(path.join(__dirname, 'public')));