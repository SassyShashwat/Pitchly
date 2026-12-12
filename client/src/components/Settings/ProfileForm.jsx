import { useEffect, useRef, useState } from "react"
import { MdCameraAlt } from "../SolarIcons.jsx"
import Input from "../Input"
import Button from "../Button"
import useAuth from "../../context/useAuth"
import { getMeReq, updateMeReq } from "../../api/authApi"
import assetUrl from "../../utils/assetUrl"

const MAX_SIZE = 3 * 1024 * 1024
const ACCEPTED = ["image/png", "image/jpeg", "image/webp"]

const toForm = (user) => ({
    username: user.username ?? "",
    title: user.title ?? "",
    email: user.email ?? "",
    phone: user.phone ?? "",
    bio: user.bio ?? "",
})

const ProfileForm = () => {

    const { updateUser } = useAuth()
    const fileRef = useRef(null)
    const previewRef = useRef(null)

    const [form, setForm] = useState(null)
    const [savedEmail, setSavedEmail] = useState("")
    const [avatar, setAvatar] = useState(null)
    const [avatarFile, setAvatarFile] = useState(null)
    const [currentPassword, setCurrentPassword] = useState("")
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    useEffect(() => {
        getMeReq()
            .then(({ user }) => {
                setForm(toForm(user))
                setSavedEmail(user.email)
                setAvatar(assetUrl(user.avatar))
            })
            .catch((err) => setError(err.response?.data?.message ?? "Could not load your profile."))
            .finally(() => setLoading(false))
    }, [])

    useEffect(() => () => {
        if (previewRef.current) URL.revokeObjectURL(previewRef.current)
    }, [])

    if (loading) {
        return <p className="font-body-sm text-body-sm text-on-surface-variant">Loading your profile...</p>
    }

    if (!form) {
        return <p className="font-body-sm text-body-sm text-error">{error}</p>
    }

    const emailChanged = form.email.trim().toLowerCase() !== savedEmail

    const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value })

    const handleSelectPhoto = (e) => {
        const selected = e.target.files?.[0]
        e.target.value = ""
        if (!selected) return

        if (!ACCEPTED.includes(selected.type)) {
            setError("Use a PNG, JPG or WEBP image.")
            return
        }

        if (selected.size > MAX_SIZE) {
            setError("Photo must be under 3 MB.")
            return
        }

        if (previewRef.current) URL.revokeObjectURL(previewRef.current)
        previewRef.current = URL.createObjectURL(selected)
        setAvatar(previewRef.current)
        setAvatarFile(selected)
        setError("")
    }

    const handleSave = async () => {
        setError("")
        setSuccess("")

        if (!form.username.trim()) {
            setError("Name is required.")
            return
        }

        const data = new FormData()
        Object.entries(form).forEach(([key, value]) => data.append(key, value))
        if (emailChanged) data.append("currentPassword", currentPassword)
        if (avatarFile) data.append("avatar", avatarFile)

        setSaving(true)

        try {
            const { user } = await updateMeReq(data)

            updateUser({ username: user.username, email: user.email, avatar: user.avatar })

            if (previewRef.current) URL.revokeObjectURL(previewRef.current)
            previewRef.current = null

            setForm(toForm(user))
            setSavedEmail(user.email)
            setAvatar(assetUrl(user.avatar))
            setAvatarFile(null)
            setCurrentPassword("")
            setSuccess("Profile updated.")
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not save your profile.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="bg-surface border border-outline-variant rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-4">
                {avatar ? (
                    <img src={avatar} alt={form.username} className="w-16 h-16 rounded-full object-cover" />
                ) : (
                    <span className="w-16 h-16 rounded-full bg-primary/10 text-primary center font-bold text-body-lg">
                        {form.username.charAt(0).toUpperCase()}
                    </span>
                )}

                <input
                    ref={fileRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={handleSelectPhoto}
                />

                <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg border border-outline-variant font-body-sm text-body-sm font-semibold text-on-surface"
                >
                    <MdCameraAlt size={16} /> Change Photo
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Full Name" id="username" maxLength={80} value={form.username} onChange={handleChange("username")} />
                <Input label="Job Title" id="title" maxLength={80} value={form.title} onChange={handleChange("title")} />
                <Input label="Email" id="email" type="email" value={form.email} onChange={handleChange("email")} />
                <Input label="Phone" id="phone" maxLength={30} value={form.phone} onChange={handleChange("phone")} />
            </div>

            {emailChanged && (
                <Input
                    label="Current Password (required to change your email)"
                    id="emailPassword"
                    type="password"
                    placeholder="••••••••"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                />
            )}

            <div className="flex flex-col gap-2">
                <label htmlFor="bio" className="font-label-caps text-label-caps text-on-surface-variant px-1">Bio</label>
                <textarea
                    id="bio"
                    rows={3}
                    maxLength={500}
                    value={form.bio}
                    onChange={handleChange("bio")}
                    className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant rounded-[14px] text-body-md font-body-md focus:border-primary focus:ring-0 focus:outline-none transition-all duration-150 resize-none"
                />
            </div>

            {error && <p className="font-body-sm text-body-sm text-error">{error}</p>}
            {success && <p className="font-body-sm text-body-sm text-emerald-600">{success}</p>}

            <div className="flex justify-end">
                <Button variant="primary" className="px-6 py-2.5 rounded-lg" onClick={handleSave} disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                </Button>
            </div>
        </div>
    )
}

export default ProfileForm