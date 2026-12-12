import { Link } from "react-router-dom"
import { MdShield, MdBlock, MdArrowForward } from "../SolarIcons.jsx"

const actions = [
    { icon: MdShield, title: "Review Startup", description: "Review pending startup profiles and update verification status.", cta: "Open Approvals", path: "/admin/approvals", tone: "bg-primary/5 text-primary" },
    { icon: MdBlock, title: "Manage Accounts", description: "Review user accounts and suspend or reactivate access.", cta: "Manage Users", path: "/admin/users", tone: "bg-error-container/40 text-error" },
]

const QuickActions = () => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {actions.map((action) => (
                <div key={action.title} className={`rounded-xl p-6 space-y-4 ${action.tone}`}>
                    <div className="flex ">
                        <div className="w-10 h-10 rounded-full bg-surface center">
                            <action.icon size={20} />
                        </div>
                        <Link to={action.path} className="flex items-center gap-1.5 font-body-sm text-body-sm font-bold ml-auto cursor-pointer">
                            {action.cta} <MdArrowForward size={16} />
                        </Link>
                    </div>
                    <div>
                        <h4 className="font-headline-md text-body-md font-bold text-on-surface">{action.title}</h4>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{action.description}</p>
                    </div>

                </div>
            ))}
        </div>
    )
}

export default QuickActions