import { MdLanguage } from "../../SolarIcons.jsx"
import { FaLinkedinIn } from "../../SolarIcons.jsx"

const ConnectRow = ({ website, linkedin }) => {

    const links = [
        website && { icon: MdLanguage, href: website, label: "Website" },
        linkedin && { icon: FaLinkedinIn, href: linkedin, label: "LinkedIn" },
    ].filter(Boolean)

    if (links.length === 0) return null

    return (
        <div className="flex items-center gap-4 pt-6 border-t border-outline-variant/50">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wide">Connect:</span>
            {links.map(({ icon: Icon, href, label }) => (
                <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-9 h-9 rounded-full border border-outline-variant center text-on-surface-variant hover:text-primary hover:border-primary transition-colors duration-150"
                >
                    <Icon size={16} />
                </a>
            ))}
        </div>
    )
}

export default ConnectRow