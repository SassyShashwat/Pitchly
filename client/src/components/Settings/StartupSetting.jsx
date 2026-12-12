import { useEffect, useState } from "react"
import { Link } from "react-router"
import { MdArrowForward } from "../SolarIcons.jsx"

import Input from "../Input"
import Select from "../Select"

import Button from "../Button"


import { getMyStartupReq,updateMyStartupReq } from "../../api/startupApi"

import { industryOptions } from "../../config/startupOptions"

const StartupSettings = () => {

    const [form, setForm] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")



    const [success, setSuccess] = useState("")

    useEffect(() => {
        getMyStartupReq()
            .then(({ startup }) => setForm({
                startupName: startup.startupName ?? "",
                website: startup.website ?? "",
                industry: startup.industry ?? "",
            }))
            .catch((err) => setError(err.response?.data?.message ?? "Could not load your startup."))
            .finally(() => setLoading(false))
    }, [])

    if (loading) {
        return <p className="font-body-sm text-body-sm text-on-surface-variant">Loading your startup...</p>
    }

    if (!form) {
        return <p className="font-body-sm text-body-sm text-error">{error}</p>
    }

    const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value })

    const handleSave = async () => {
        setError("")
        setSuccess("")

        if (!form.startupName.trim()) {
            setError("Startup name is required.")
            return
        }

        const data = new FormData()
        Object.entries(form).forEach(([key, value]) => data.append(key, value))

        setSaving(true)

        try {
            await updateMyStartupReq(data)
            setSuccess("Startup details updated.")
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not save your startup.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="bg-surface border border-outline-variant rounded-2xl p-6 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Startup Name" id="startupName" maxLength={100} value={form.startupName} onChange={handleChange("startupName")} />
                <Input label="Website" id="website" maxLength={200} value={form.website} onChange={handleChange("website")} />
                <Select
                    label="Industry"
                    id="industry"
                    value={form.industry}
                    onChange={handleChange("industry")}
                    options={industryOptions}
                />
            </div>

            {error && <p className="font-body-sm text-body-sm text-error">{error}</p>}
            {success && <p className="font-body-sm text-body-sm text-emerald-600">{success}</p>}

            <div className="flex items-center justify-between border-t border-outline-variant/50 pt-5">
                <Link to="/dashboard/startup" className="flex items-center gap-1 font-body-sm text-body-sm text-primary font-semibold">
                    Manage Full Startup Profile <MdArrowForward size={16} />
                </Link>
                <Button variant="primary" className="px-6 py-2.5 rounded-lg" onClick={handleSave} disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                </Button>
            </div>
        </div>
    )
}

export default StartupSettings