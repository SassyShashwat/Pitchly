import { useState } from "react"
import Input from "../Input"
import Button from "../Button"
import { changePasswordReq } from "../../api/authApi"

const emptyForm = { currentPassword: "", newPassword: "", confirmPassword: "" }

const ChangePasswordCard = ({ onChanged }) => {

    const [form, setForm] = useState(emptyForm)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value })

    const handleSubmit = async () => {
        setError("")
        setSuccess("")

        if (!form.currentPassword) {
            setError("Enter your current password.")
            return
        }

        if (form.newPassword.length < 8) {
            setError("New password must be at least 8 characters.")
            return
        }

        if (form.newPassword !== form.confirmPassword) {
            setError("New passwords don't match.")
            return
        }

        setSaving(true)

        try {
            const { message } = await changePasswordReq({
                currentPassword: form.currentPassword,
                newPassword: form.newPassword,
            })
            setSuccess(message)
            setForm(emptyForm)
            onChanged?.()
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not update your password.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="bg-surface border border-outline-variant rounded-xl p-6 space-y-4">
            <h4 className="font-headline-md text-body-md font-bold text-on-surface">Change Password</h4>

            <Input
                label="Current Password"
                id="currentPassword"
                type="password"
                placeholder="Enete current password"
                value={form.currentPassword}
                onChange={handleChange("currentPassword")}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                    label="New Password"
                    id="newPassword"
                    type="password"
                    placeholder="Enter new password"
                    value={form.newPassword}
                    onChange={handleChange("newPassword")}
                />
                <Input
                    label="Confirm Password"
                    id="confirmPassword"
                    type="password"
                    placeholder="Repeat new password"
                    value={form.confirmPassword}
                    onChange={handleChange("confirmPassword")}
                />
            </div>

            {error && <p className="font-body-sm text-body-sm text-error">{error}</p>}
            {success && <p className="font-body-sm text-body-sm text-emerald-600">{success}</p>}

            <div className="flex justify-end">
                <Button variant="primary" className="px-6 py-2.5 rounded-lg" onClick={handleSubmit} disabled={saving}>
                    {saving ? "Updating..." : "Update Password"}
                </Button>
            </div>
        </div>
    )
}

export default ChangePasswordCard