import mongoose from "mongoose";

const teamMemberSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true, maxlength: 80 },
        role: { type: String, trim: true, maxlength: 80 },
    },
    { _id: false }
)

const roadmapItemSchema = new mongoose.Schema(
    {
        period: { type: String, trim: true, maxlength: 40 },
        title: { type: String, required: true, trim: true, maxlength: 100 },
        description: { type: String, trim: true, maxlength: 400 },
        done: { type: Boolean, default: false },
    },
    { _id: false }
)

const slideSchema = new mongoose.Schema(
    {
        image: { type: String, required: true },
    }
)

const startupSchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        startupName: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100,
        },
        industry: { type: String, maxlength: 80 },
        stage: { type: String, maxlength: 80 },
        teamSize: { type: String, maxlength: 80 },
        location: { type: String, trim: true, maxlength: 80 },
        fundingGoal: { type: Number, min: 0 },
        website: { type: String, trim: true, maxlength: 200 },
        linkedin: { type: String, trim: true, maxlength: 200 },
        overview: { type: String, trim: true, maxlength: 2000 },
        problem: { type: String, trim: true, maxlength: 1000 },
        solution: { type: String, trim: true, maxlength: 1000 },
        logo: String,
        banner: String,
        team: { type: [teamMemberSchema], default: [] },
        roadmap: { type: [roadmapItemSchema], default: [] },
        slides: { type: [slideSchema], default: [] },
        status: {
            type: String,
            enum: ["pending", "active", "suspended", "rejected"],
            default: "pending",
        }
    },
    { timestamps: true }
)

const Startup = mongoose.model("Startup", startupSchema)

export default Startup