import { useEffect, useState } from "react"
import { getMyInvestorReq, updateMyInvestorReq } from "../../api/investorApi"
import Button from "../Button"
import ChipMultiSelect from "../ChipMultiSelect"
import Input from "../Input"
import Select from "../Select"
import { industryOptions } from "../../config/startupOptions"

const stages = ["Pre-Seed", "Seed", "Series A", "Series B+", "Growth"]
const ranges = ["₹1L - ₹5L", "₹5L - ₹50L", "₹50L - ₹2Cr", "₹2Cr - ₹10Cr", "₹10Cr+"]

const InvestorSetting = () => {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    useEffect(() => {
        let isActive = true
        getMyInvestorReq()
            .then(({ investor }) => {
                if (!isActive) return
                setProfile({
                    investorName: investor.investorName ?? "",
                    industries: investor.industries ?? [],
                    stage: investor.stage ?? "",
                    investmentRange: investor.investmentRange ?? "",
                })
            })
            .catch((err) => {
                if (isActive) setError(err.response?.data?.message ?? "Could not load your investor profile.")
            })
            .finally(() => {
                if (isActive) setLoading(false)
            })

        return () => { isActive = false }
    }, [])

    const toggleIndustry = (industry) => {
        setProfile((current) => ({
            ...current,
            industries: current.industries.includes(industry)
                ? current.industries.filter((item) => item !== industry)
                : [...current.industries, industry],
        }))
    }

    const handleSave = async () => {
        setError("")
        setSuccess("")
        setSaving(true)
        try {
            const { investor } = await updateMyInvestorReq(profile)
            setProfile({
                investorName: investor.investorName,
                industries: investor.industries ?? [],
                stage: investor.stage ?? "",
                investmentRange: investor.investmentRange ?? "",
            })
            setSuccess("Investor profile updated.")
        } catch (err) {
            setError(err.response?.data?.message ?? "Could not save your investor profile.")
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return <p className="font-body-sm text-body-sm text-on-surface-variant">Loading investor profile...</p>
    }

    if (!profile) {
        return <p role="alert" className="font-body-sm text-body-sm text-error">{error}</p>
    }

    return (
        <div className="bg-surface border border-outline-variant rounded-2xl p-6 space-y-6">
            <Input
                label="Investor / Firm Name"
                id="investorName"
                maxLength={100}
                value={profile.investorName}
                onChange={(event) => setProfile({ ...profile, investorName: event.target.value })}
            />
            <ChipMultiSelect
                label="Investment Focus"
                options={industryOptions}
                selected={profile.industries}
                onToggle={toggleIndustry}
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Select
                    label="Investment Stage"
                    id="investorStage"
                    placeholder="Select stage"
                    options={stages}
                    value={profile.stage}
                    onChange={(event) => setProfile({ ...profile, stage: event.target.value })}
                />
                <Select
                    label="Typical Investment Range"
                    id="investmentRange"
                    placeholder="Select range"
                    options={ranges}
                    value={profile.investmentRange}
                    onChange={(event) => setProfile({ ...profile, investmentRange: event.target.value })}
                />
            </div>
            {error && <p role="alert" className="font-body-sm text-body-sm text-error">{error}</p>}
            {success && <p className="font-body-sm text-body-sm text-emerald-600">{success}</p>}
            <div className="flex justify-end border-t border-outline-variant/50 pt-5">
                <Button variant="primary" className="px-6 py-2.5 rounded-lg" onClick={handleSave} disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                </Button>
            </div>
        </div>
    )
}

export default InvestorSetting
