import mongoose from "mongoose"
import bcrypt from "bcryptjs"
const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
            maxlength: 80,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true,
            select: false
        },

        role: {
            type: String,
            required: true,
            enum: ["startup", "investor", "admin"],
        },
        accountStatus: {
            type: String,
            enum: ["active", "suspended"],
            default: "active",
        },
        phone: { type: String, trim: true, maxlength: 30 },
        title: { type: String, trim: true, maxlength: 80 },
        bio: { type: String, trim: true, maxlength: 500 },
        avatar: String,
    },

    
    { timestamps: true }
)

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password, 12)
})

userSchema.methods.comparePassword = function (candidate) {
    return bcrypt.compare(candidate, this.password)
}

const User = mongoose.model("User", userSchema)

export default User