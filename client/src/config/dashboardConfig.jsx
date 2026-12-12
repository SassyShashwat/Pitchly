import { MdOutlineSpaceDashboard, MdGroup, MdVerifiedUser, MdBarChart, MdSettings, MdHelpOutline, MdLogout, MdInsights, MdNotifications,MdBookmarkBorder } from "../components/SolarIcons.jsx"
import { IoRocketOutline } from "../components/SolarIcons.jsx";
import { FaRegCompass } from "../components/SolarIcons.jsx";
import { PiPresentationChart } from "../components/SolarIcons.jsx";
import { RxPeople } from "../components/SolarIcons.jsx";

export const adminSidebarProps = {
    brandTitle: "Pitchly",
    brandSubtitle: "Admin Console",
    navItems: [
        { icon: MdOutlineSpaceDashboard, label: "Dashboard", path: "/admin" },
        { icon: MdGroup, label: "Users", path: "/admin/users" },
        { icon: IoRocketOutline, label: "Startups", path: "/admin/startups" },
        { icon: MdInsights, label: "Investors", path: "/admin/investors" },
        { icon: MdVerifiedUser, label: "Approvals", path: "/admin/approvals" },
        { icon: MdBarChart, label: "Reports", path: "/admin/reports" },
        
        { icon: MdSettings, label: "Settings", path: "/admin/settings" },
    ],

    bottomLinks: [
       
        { icon: MdLogout, label: "Sign Out", action: "logout" },
    ],
}

export const adminTopbarProps = {
    placeholder: "Search startups, founders, or investors...",
    user: { name: "Admin", role: "Manager", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80" },
}

export const userSidebarProps = {
    brandTitle: "Pitchly",
    brandSubtitle: "Premium Network",
    navItems: [
        { icon: MdOutlineSpaceDashboard, label: "Dashboard", path: "/dashboard" },
        { icon: IoRocketOutline, label: "My Startup", path: "/dashboard/startup" },

        { icon: FaRegCompass, label: "Discover", path: "/dashboard/discover" },
        { icon: MdBookmarkBorder, label: "Bookmarks", path: "/dashboard/bookmarks" },
        
        
        { icon: PiPresentationChart, label: "Pitch Deck", path: "/dashboard/pitch-deck" },
        { icon: MdSettings, label: "Settings", path: "/dashboard/settings" },

    ],
    
    bottomLinks: [
        
        { icon: MdLogout, label: "Sign Out", action: "logout" },

    ],
}

export const investorSidebarProps = {
    brandTitle: "Pitchly",
    brandSubtitle: "Investor Network",
    navItems: [
        { icon: MdOutlineSpaceDashboard, label: "Dashboard", path: "/dashboard" },
        { icon: FaRegCompass, label: "Discover Startups", path: "/dashboard/discover" },
        { icon: MdBookmarkBorder, label: "Bookmarks", path: "/dashboard/bookmarks" },
        { icon: MdSettings, label: "Settings", path: "/dashboard/settings" },
    ],
    bottomLinks: [
        { icon: MdLogout, label: "Sign Out", action: "logout" },
    ],
}


export const userTopbarProps = {


    user: { name: "hello", role: "Founder @ Pitchly", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80" },
}