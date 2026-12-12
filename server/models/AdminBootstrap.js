import mongoose from "mongoose"

const adminBootstrapSchema = new mongoose.Schema(
    {
        _id: String,
        leaseExpiresAt: Date,
        completedAt: Date,
    },
    { versionKey: false },
)

const AdminBootstrap = mongoose.model("AdminBootstrap", adminBootstrapSchema)

export default AdminBootstrap
