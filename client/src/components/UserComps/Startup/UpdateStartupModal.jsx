import { useState } from "react"
import { MdClose } from "../../SolarIcons.jsx"
import Input from "../../Input"
import Select from "../../Select"
import Button from "../../Button"
import ImagePicker from "../../ImagePicker"
import TeamEditor from "./TeamEditor"
import RoadmapEditor from "./RoadmapEditor"
import assetUrl from "../../../utils/assetUrl"
import { updateMyStartupReq } from "../../../api/startupApi"
import { industryOptions, stageOptions, teamSizeOptions } from "../../../config/startupOptions"

const SectionTitle = ({ children }) => (
    <h4 className="font-label-caps text-label-caps text-primary uppercase tracking-wide">{children}</h4>
)

const TextArea = ({ label, id, value, onChange, maxLength, placeholder, rows = 4 }) => (
    <div className="flex flex-col gap-2">
        <label htmlFor={id} className="font-label-caps text-label-caps text-on-surface-variant px-1 pt-4">{label}</label>
        <textarea
            id={id}
            rows={rows}
            maxLength={maxLength}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full px-4 py-2 bg-surface-container-low border border-outline-variant rounded-lg text-body-sm font-body-md focus:outline-none focus:border-primary resize-none transition-colors duration-150"
        />
        <p className="text-right font-body-sm text-[11px] text-on-surface-variant">{value.length}/{maxLength}</p>
    </div>
)

const buildForm = (startup) => ({
    startupName: startup.startupName ?? "",
    industry: startup.industry ?? "",
    stage: startup.stage ?? "",
    teamSize: startup.teamSize ?? "",
    location: startup.location ?? "",
    fundingGoal: startup.fundingGoal ?? "",
    website: startup.website ?? "",
    linkedin: startup.linkedin ?? "",
    overview: startup.overview ?? "",
    problem: startup.problem ?? "",
    solution: startup.solution ?? "",
})

const UpdateStartupModal = ({ startup, onClose, onSaved }) => {

    const [form, setForm] = useState(() => buildForm(startup))
    const [team, setTeam] = useState(() => startup.team ?? [])
    const [roadmap, setRoadmap] = useState(() => startup.roadmap ?? [])
    const [logoFile, setLogoFile] = useState(null)
    const [bannerFile, setBannerFile] = useState(null)
    const [error, setError] = useState("")
    const [saving, setSaving] = useState(false)

    const setField = (field, value) => setForm((prev) => ({ ...prev, [field]: value }))

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError("")

        if (!form.startupName.trim()) {
            setError("Startup name is required.")
            return
        }

        const data = new FormData()
        Object.entries(form).forEach(([key, value]) => data.append(key, value))
        data.append("team", JSON.stringify(team))
        data.append("roadmap", JSON.stringify(roadmap))
        if (logoFile) data.append("logo", logoFile)
        if (bannerFile) data.append("banner", bannerFile)

        setSaving(true)

        try {
            const { startup: updated } = await updateMyStartupReq(data)
            onSaved(updated)
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not save your changes.")
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="fixed inset-0 z-50 bg-black/40 center p-4">
            <div className="bg-surface rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between p-6 pb-4 border-b border-outline-variant">
                    <h3 className="font-headline-md text-body-lg font-bold text-on-surface">Update Startup</h3>
                    <button type="button" onClick={onClose} aria-label="Close" className="text-on-surface-variant">
                        <MdClose size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col min-h-0">
                    <div className="overflow-y-auto p-6 space-y-8">
                        <section className="space-y-4">
                            <SectionTitle>Branding</SectionTitle>
                            <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-6">
                                <ImagePicker
                                    label="Logo"
                                    hint="Square image, up to 3 MB."
                                    currentUrl={assetUrl(startup.logo)}
                                    onChange={setLogoFile}
                                />
                                <ImagePicker
                                    label="Banner"
                                    hint="Wide image (about 1600 x 400), up to 3 MB."
                                    currentUrl={assetUrl(startup.banner)}
                                    onChange={setBannerFile}
                                    wide
                                />
                            </div>
                        </section>

                        <section className="space-y-1">
                            <SectionTitle>Basics</SectionTitle>
                            <Input
                                label="Startup Name *"
                                id="startupName"
                                maxLength={100}
                                value={form.startupName}
                                onChange={(e) => setField("startupName", e.target.value)}
                            />
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                                <Select
                                    label="Industry"
                                    id="industry"
                                    placeholder="Select industry"
                                    options={industryOptions}
                                    value={form.industry}
                                    onChange={(e) => setField("industry", e.target.value)}
                                />
                                <Select
                                    label="Stage"
                                    id="stage"
                                    placeholder="Select stage"
                                    options={stageOptions}
                                    value={form.stage}
                                    onChange={(e) => setField("stage", e.target.value)}
                                />
                                <Select
                                    label="Team Size"
                                    id="teamSize"
                                    placeholder="Select team size"
                                    options={teamSizeOptions}
                                    value={form.teamSize}
                                    onChange={(e) => setField("teamSize", e.target.value)}
                                />
                                <Input
                                    label="Location"
                                    id="location"
                                    placeholder="San Francisco, CA"
                                    maxLength={80}
                                    value={form.location}
                                    onChange={(e) => setField("location", e.target.value)}
                                />
                            </div>
                            <Input
                                label="Funding Goal (USD millions)"
                                id="fundingGoal"
                                type="number"
                                min="0"
                                step="0.1"
                                placeholder="5.2"
                                value={form.fundingGoal}
                                onChange={(e) => setField("fundingGoal", e.target.value)}
                            />
                        </section>

                        <section className="space-y-1">
                            <SectionTitle>Your Story</SectionTitle>
                            <TextArea
                                label="Executive Overview"
                                id="overview"
                                maxLength={2000}
                                placeholder="What are you building, and why does it matter?"
                                value={form.overview}
                                onChange={(e) => setField("overview", e.target.value)}
                            />
                            <TextArea
                                label="The Problem"
                                id="problem"
                                maxLength={1000}
                                rows={3}
                                value={form.problem}
                                onChange={(e) => setField("problem", e.target.value)}
                            />
                            <TextArea
                                label="The Solution"
                                id="solution"
                                maxLength={1000}
                                rows={3}
                                value={form.solution}
                                onChange={(e) => setField("solution", e.target.value)}
                            />
                        </section>

                        <section className="space-y-1">
                            <SectionTitle>Links</SectionTitle>
                            <Input
                                label="Website"
                                id="website"
                                placeholder="https://yourstartup.com"
                                maxLength={200}
                                value={form.website}
                                onChange={(e) => setField("website", e.target.value)}
                            />
                            <Input
                                label="LinkedIn"
                                id="linkedin"
                                placeholder="https://linkedin.com/company/yourstartup"
                                maxLength={200}
                                value={form.linkedin}
                                onChange={(e) => setField("linkedin", e.target.value)}
                            />
                        </section>

                        <section className="space-y-4">
                            <SectionTitle>Core Leadership</SectionTitle>
                            <TeamEditor team={team} onChange={setTeam} />
                        </section>

                        <section className="space-y-4">
                            <SectionTitle>Roadmap & Milestones</SectionTitle>
                            <RoadmapEditor roadmap={roadmap} onChange={setRoadmap} />
                        </section>
                    </div>

                    <div className="flex items-center justify-end gap-3 p-6 pt-4 border-t border-outline-variant">
                        {error && <p className="mr-auto font-body-sm text-body-sm text-error">{error}</p>}
                        <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save Changes"}</Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default UpdateStartupModal