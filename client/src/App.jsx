import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import MainLayout from './layouts/MainLayout'
import { adminSidebarProps, adminTopbarProps, userSidebarProps, userTopbarProps } from './config/dashboardConfig'
import ProtectedRoute from './routes/ProtectedRoute'

const TermsOfService = lazy(() => import('./pages/TermsOfService.jsx'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const Features = lazy(() => import('./pages/Features.jsx'))
const Community = lazy(() => import('./pages/Community.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const SignIn = lazy(() => import('./components/AuthComps/SignIn.jsx'))
const SignUp = lazy(() => import('./components/AuthComps/SignUp.jsx'))
const AdminSetup = lazy(() => import('./components/AuthComps/AdminSetup.jsx'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.jsx'))
const UserDashboard = lazy(() => import('./pages/UserDashboard.jsx'))
const AuthLayout = lazy(() => import('./layouts/AuthLayout.jsx'))
const PlainLayout = lazy(() => import('./layouts/PlainLayout.jsx'))
const DashboardLayout = lazy(() => import('./layouts/DashboardLayout.jsx'))
const MyStartup = lazy(() => import('./pages/MyStartup.jsx'))
const Discover = lazy(() => import('./pages/Discover.jsx'))
const PitchDeck = lazy(() => import('./pages/PitchDeck.jsx'))
const Settings = lazy(() => import('./pages/Settings.jsx'))
const AdminUsers = lazy(() => import('./pages/AdminUsers.jsx'))
const AdminStartups = lazy(() => import('./pages/AdminStartups.jsx'))
const AdminSettings = lazy(() => import('./pages/AdminSettings.jsx'))
const AdminApprovals = lazy(() => import('./pages/AdminApprovals.jsx'))
const AdminReports = lazy(() => import('./pages/AdminReports.jsx'))
const AdminInvestors = lazy(() => import('./pages/AdminInvestors.jsx'))
const Bookmarks = lazy(() => import('./pages/Bookmarks.jsx'))
const StartupProfile = lazy(() => import('./pages/StartupProfile.jsx'))

const App = () => {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/community" element={<Community />} />
          <Route path="/about" element={<About />} />
        </Route>

        <Route path="/auth" element={<AuthLayout />}>
          <Route path="signin" element={<SignIn />} />
          <Route path="signup" element={<SignUp />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="/admin/login" element={<SignIn adminOnly />} />
          <Route path="/admin/setup" element={<AdminSetup />} />
        </Route>

        <Route element={<PlainLayout />}>
          <Route path="/TermsOfService" element={<TermsOfService />} />
          <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<DashboardLayout sidebarProps={adminSidebarProps} topbarProps={adminTopbarProps} />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="startups" element={<AdminStartups />} />
            <Route path="startups/:id" element={<StartupProfile />} />
            <Route path="investors" element={<AdminInvestors />} />
            <Route path="approvals" element={<AdminApprovals />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["startup", "investor"]} />}>
          <Route path="/dashboard" element={<DashboardLayout sidebarProps={userSidebarProps} topbarProps={userTopbarProps} />}>
            <Route index element={<UserDashboard />} />
            <Route path="discover" element={<Discover />} />
            <Route path="discover/:id" element={<StartupProfile />} />
            <Route path="bookmarks" element={<Bookmarks />} />
            <Route path="settings" element={<Settings />} />
            <Route element={<ProtectedRoute allowedRoles={["startup"]} />}>
              <Route path="startup" element={<MyStartup />} />
              <Route path="pitch-deck" element={<PitchDeck />} />
            </Route>
          </Route>
        </Route>

        <Route path='*' element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}

export default App