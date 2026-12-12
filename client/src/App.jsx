import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'


import TermsOfService from './pages/TermsOfService'

import PrivacyPolicy from './pages/PrivacyPolicy'
import NotFound from './pages/NotFound'
import Features from './pages/Features'

import Community from './pages/Community'
import About from './pages/About'
import SignIn from './components/AuthComps/SignIn'
import SignUp from './components/AuthComps/SignUp'
import AdminSetup from './components/AuthComps/AdminSetup'

import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import MainLayout from './layouts/MainLayout'
import AuthLayout from './layouts/AuthLayout'
import PlainLayout from './layouts/PlainLayout'
import DashboardLayout from './layouts/DashboardLayout'

import MyStartup from './pages/MyStartup'

import Discover from './pages/Discover'

import { adminSidebarProps, adminTopbarProps, userSidebarProps, userTopbarProps } from './config/dashboardConfig'
import PitchDeck from "./pages/PitchDeck"

import Settings from './pages/Settings'
import AdminUsers from './pages/AdminUsers'
import AdminStartups from './pages/AdminStartups'
import AdminSettings from './pages/AdminSettings'


import AdminApprovals from './pages/AdminApprovals'
import AdminReports from './pages/AdminReports'
import ProtectedRoute from './routes/ProtectedRoute'
import AdminInvestors from './pages/AdminInvestors'

import Bookmarks from './pages/Bookmarks'

import StartupProfile from './pages/StartupProfile'

const App = () => {
  return (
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
  )
}

export default App