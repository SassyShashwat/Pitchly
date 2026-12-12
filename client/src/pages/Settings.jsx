import { useState } from "react"
import { MdPerson, MdRocketLaunch, MdShield, MdInsights } from "../components/SolarIcons.jsx"
import SettingsNav from "../components/Settings/SettingsNav"
import SettingsSection from "../components/Settings/SettingsSection"
import ProfileForm from "../components/Settings/ProfileForm"
import ChangePasswordCard from "../components/Settings/ChangePasswordCard"
import ActiveSessionsCard from "../components/Settings/ActiveSessionsCard"
import StartupSettings from "../components/Settings/StartupSetting"
import InvestorSetting from "../components/Settings/InvestorSetting"
import useAuth from "../context/useAuth"

const allTabs = [
    { id: "profile", label: "Profile", icon: MdPerson },
    { id: "startup", label: "Startup", icon: MdRocketLaunch },
    { id: "security", label: "Security", icon: MdShield },
    { id: "investor", label: "Investor", icon: MdInsights },
]

const Settings = () => {

    const { user } = useAuth()
    const [activeTab, setActiveTab] = useState("profile")
    const [sessionsKey, setSessionsKey] = useState(0)

    const tabs = allTabs.filter((tab) => (
        (tab.id !== "startup" || user.role === "startup") &&
        (tab.id !== "investor" || user.role === "investor")
    ))

    return (
        <>
            <div>
                <h1 className="font-headline-lg text-headline-lg text-on-surface">Account Settings</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
                <div className="lg:col-span-1">
                    <SettingsNav tabs={tabs} active={activeTab} onChange={setActiveTab} />
                </div>

                <div className="lg:col-span-3 space-y-8">
                    {activeTab === "profile" && <ProfileForm />}

                    {activeTab === "startup" && <StartupSettings />}
                    {activeTab === "investor" && <InvestorSetting />}

                    {activeTab === "security" && (
                        <SettingsSection icon={MdShield} title="Security & Access">
                            <div className="space-y-6">
                                <ChangePasswordCard onChanged={() => setSessionsKey((key) => key + 1)} />
                                <ActiveSessionsCard key={sessionsKey} />
                            </div>
                        </SettingsSection>
                    )}
                </div>
            </div>
        </>
    )
}

export default Settings