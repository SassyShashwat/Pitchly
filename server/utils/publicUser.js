const publicUser = (user) => ({
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
    phone: user.phone ?? "",
    title: user.title ?? "",
    bio: user.bio ?? "",
    avatar: user.avatar ?? null,
    createdAt: user.createdAt,
})

export default publicUser