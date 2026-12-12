import jwt from "jsonwebtoken"

const token = (userID, sessionID, expiresIn = process.env.JWT_EXPIRES_IN) => {
    return jwt.sign(
        { id: userID, sid: sessionID },
        process.env.JWT_SECRET,
        {
            expiresIn
        }
    )
}

export default token