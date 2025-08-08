const mongoose = require("mongoose");

const pitch_schema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    },
    description: {
        type: String,
        required: true
    },
    tagline: {
        type: String,
        required: true
    },
    thumbnail_poster: {
        type: String,
        required: true
    },
    pdf_slides: {
        type: String,
        required: false,
        default: true
    },
    video_url: {
        type: String,
        required: false,
        default: true
    },
    category: {
        type: String,
        required: true
    },
    pitch_type: {
        type: String,
        required: true,
        enum: ["private", "public"],
        default: "private"
    },
    tags: {
        type: String,
        default: "none"
    },
    team_roles: {
        type: String,
        default: "none"
    }

})