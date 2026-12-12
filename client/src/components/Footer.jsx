import { Link } from "react-router-dom";

const platformLinks = [
    { label: "Explore Features", path: "/features" },
    { label: "Community", path: "/community" },
    { label: "Success Stories", path: "/community" },
];

export default function Footer() {
    return (
        <footer className="bg-on-background text-white pt-24 pb-12 px-margin_mobile md:px-margin_desktop">
            <div className="max-w-max_width mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
                    <div className="md:col-span-4 space-y-6">
                        <span className="font-headline-md text-headline-md font-bold">Pitchly</span>
                        <p className="font-body-sm text-surface-variant opacity-60 max-w-xs">
                            The definitive professional network for the next generation of global industry leaders.
                        </p>
                    </div>

                    <div className="md:col-span-2 space-y-4">
                        <h5 className="font-label-caps text-label-caps text-white">Platform</h5>
                        <ul className="space-y-2 opacity-60 font-body-sm">
                            {platformLinks.map((link) => (
                                <li key={link.path + link.label}>
                                    <Link to={link.path} className="hover:text-primary transition-colors">{link.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-2 space-y-4">
                        <h5 className="font-label-caps text-label-caps text-white">Company</h5>
                        <ul className="space-y-2 opacity-60 font-body-sm">
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-4 space-y-4">
                        <h5 className="font-label-caps text-label-caps text-white">Join Pitchly</h5>
                        <p className="font-body-sm opacity-60">Connect with founders and investors building what comes next.</p>
                        <Link to="/auth/signup" className="inline-flex bg-primary px-4 py-2 rounded-lg font-body-sm whitespace-nowrap">Create Account</Link>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="font-body-sm text-xs opacity-40">© 2026 Pitchly Inc. All rights reserved.</p>
                    <div className="flex gap-8 opacity-40 font-body-sm text-xs">
                        <Link to="/PrivacyPolicy" className="hover:opacity-100">Privacy Policy</Link>
                        <Link to="/TermsOfService" className="hover:opacity-100">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}