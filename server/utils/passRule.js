const passwordRule = "Password must be between 8 and 72 characters."

const isValidPassword = (value) => (
    typeof value === "string" && value.length >= 8 && Buffer.byteLength(value, "utf8") <= 72
)

export { passwordRule, isValidPassword }