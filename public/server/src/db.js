"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stopClient = exports.connectClient = void 0;
const mongodb_1 = require("mongodb");
const config_1 = require("./config");
let connectedClient;
const connectClient = async () => {
    if (connectedClient) {
        return connectedClient.db(config_1.DATABASE_NAME);
    }
    const client = new mongodb_1.MongoClient(config_1.MONGODB_URI);
    await client.connect(); //async
    //ping
    await client.db(config_1.DATABASE_NAME).command({ ping: 1 });
    console.info("Connected to MongoDB");
    connectedClient = client;
    return connectedClient.db(config_1.DATABASE_NAME);
};
exports.connectClient = connectClient;
const stopClient = async () => {
    await connectedClient?.close();
};
exports.stopClient = stopClient;
