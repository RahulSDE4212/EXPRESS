const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

app.get('/files', (req, res) => {
    fs.readdir(path.join(__dirname, "files"), (err, files) => {
        if(err){
            return res.status(500).json({
                error: "Could not read files"
            })
        }

        res.status(200).json(files);
    })
})

const filesDirectory = path.resolve(__dirname, "files");
app.get("/file/:filename", (req, res) => {
    const filePath = path.resolve(filesDirectory, req.params.filename);

    if(!filePath.startsWith(filesDirectory + path.sep)){
        return res.sendStatus(404);
    }

    fs.readFile(filePath, "utf-8", (err, content) => {
        if(err){
            if(["ENOENT", "ENOTDIR", "EISDIR"].includes(err.code)){
                return res.sendStatus(404);
            }
            return res.sendStatus(500);
        }

        res.status(200).type("text/plain").send(content);
    })
})

// Handle all unmatched routes
app.use((req, res) => {
    return res.sendStatus(404);
});


app.listen(3000, () => {
    console.log("server is running at port 3000");
})