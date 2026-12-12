import EmptySection from "./EmptySection"

const CoreLeadership = ({ team, onEdit }) => {

    if (team.length === 0) {

        if (!onEdit) return null
        return (
            <EmptySection
                title="Core Leadership"
                hint="Introduce the founders and key people behind the startup."
                onAdd={onEdit}
            />
        )
    }

    return (
        <div>
            <h3 className="font-headline-md text-body-lg font-bold text-primary mb-4">Core Leadership</h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {team.map((member, index) => (
                    <div key={`${member.name}-${index}`} className="bg-surface border border-outline-variant rounded-2xl p-5 text-center">
                        <span className="w-14 h-14 rounded-full bg-primary/10 text-primary center font-bold text-body-lg mx-auto mb-3">
                            {member.name.charAt(0).toUpperCase()}
                        </span>
                        <p className="font-body-sm text-body-sm font-bold text-on-surface">{member.name}</p>
                        {member.role && <p className="font-body-sm text-[12px] text-primary">{member.role}</p>}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default CoreLeadership