import mongoose from "mongoose";

let connectionPromise

const db = async () => {
    if (mongoose.connection.readyState === 1) return mongoose.connection

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGO_URI)
            .then((connection) => {
                connectionPromise = undefined
                console.log("Mongo DataBase Connected!")
                return connection
            })
            .catch((err) => {
                connectionPromise = undefined
                console.error("Mongo DB failed to connect:", err.message)
                throw err
            })
    }

    return connectionPromise
}

export default db
