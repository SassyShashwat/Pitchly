import { MdAdd, MdDeleteOutline } from "../../SolarIcons.jsx"

const inputClass = "w-full px-3 py-2 bg-surface-container-low border border-outline-variant rounded-lg text-body-sm font-body-md focus:outline-none focus:border-primary transition-colors duration-150"

const TeamEditor = ({ team, onChange }) => {

    const updateMember = (index, field, value) => {
        onChange(team.map((member, i) => (i === index ? { ...member, [field]: value } : member)))
    }

    const removeMember = (index) => onChange(team.filter((_, i) => i !== index))

    const addMember = () => onChange([...team, { name: "", role: "" }])

    return (
        <div className="space-y-3">
            {team.map((member, index) => (
                <div key={index} className="flex items-center gap-2">
                    <input
                        className={inputClass}
                        placeholder="Full name"
                        maxLength={80}
                        value={member.name}
                        onChange={(e) => updateMember(index, "name", e.target.value)}
                    />
                    <input
                        className={inputClass}
                        placeholder="Role (e.g. CTO)"
                        maxLength={80}
                        value={member.role}
                        onChange={(e) => updateMember(index, "role", e.target.value)}
                    />
                    <button
                        type="button"
                        onClick={() => removeMember(index)}
                        aria-label="Remove team member"
                        className="w-9 h-9 rounded-lg border border-outline-variant center text-on-surface-variant shrink-0"
                    >
                        <MdDeleteOutline size={18} />
                    </button>
                </div>
            ))}

            {team.length < 12 && (
                <button
                    type="button"
                    onClick={addMember}
                    className="flex items-center gap-1 font-body-sm text-body-sm text-primary font-semibold"
                >
                    <MdAdd size={16} /> Add team member
                </button>
            )}
        </div>
    )
}

export default TeamEditor