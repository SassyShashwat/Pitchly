import { useState } from "react"
import { useNavigate } from "react-router"
import useAuth from "../../context/useAuth"
import Input from "../Input"
import Button from "../Button"
import AuthFooterNote from "./AuthFooterNote"

const AdminSetup = () => {
    const navigate = useNavigate()
    const { setupAdmin } = useAuth()
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        setupToken: "",
    })
    const [rememberMe, setRememberMe] = useState(false)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleChange = (event) => {
        setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError("")
        setLoading(true)

        try {
            await setupAdmin(form, rememberMe)
            navigate("/admin", { replace: true })
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not set up the admin account.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="min-h-screen center bg-surface-container-lowest p-4 sm:p-8">
            <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
                <div>
                    <p className="mb-2 font-body-sm text-primary font-semibold">Pitchly Administration</p>
                    <h1 className="font-headline-lg text-3xl font-bold text-on-surface">Initial Admin Setup</h1>
                    <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                        Create the first admin account using the setup token configured by the server.
                    </p>
                </div>

                <Input
                    label="Admin Name"
                    id="admin-username"
                    name="username"
                    autoComplete="name"
                    maxLength={80}
                    value={form.username}
                    onChange={handleChange}
                    required
                />
                <Input
                    label="Work Email"
                    id="admin-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />
                <Input
                    label="Password"
                    id="admin-password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    minLength={8}
                    maxLength={72}
                    value={form.password}
                    onChange={handleChange}
                    required
                />
                <Input
                    label="One-time Setup Token"
                    id="admin-setup-token"
                    name="setupToken"
                    type="password"
                    autoComplete="off"
                    value={form.setupToken}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="admin-remember-me" className="flex w-fit cursor-pointer items-center gap-2 font-body-sm text-body-sm">
                    <input
                        id="admin-remember-me"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(event) => setRememberMe(event.target.checked)}
                    />
                    Remember Me
                </label>

                {error && <p role="alert" className="font-body-sm text-body-sm text-error">{error}</p>}

                <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "Creating Admin..." : "Create Admin Account"}
                </Button>

                <p className="text-center font-body-sm text-body-sm">
                    Already set up?{" "}
                    <button type="button" className="text-primary-container underline" onClick={() => navigate("/admin/login")}>
                        Admin sign in
                    </button>
                </p>
                <AuthFooterNote />
            </form>
        </main>
    )
}

export default AdminSetup
