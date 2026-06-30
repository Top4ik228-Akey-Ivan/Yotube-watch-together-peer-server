const express = require("express");
const { ExpressPeerServer } = require("peer");

const app = express();

const port = process.env.PORT || 9000;

app.get("/", (_, res) => {
    res.send("PeerJS server is running 🚀");
});

const server = app.listen(port, () => {
    console.log(`Server started on port ${port}`);
});

const peerServer = ExpressPeerServer(server, {
    path: "/",
});

app.use("/peerjs", peerServer);