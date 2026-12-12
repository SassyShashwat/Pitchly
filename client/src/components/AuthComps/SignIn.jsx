import { useState } from 'react'
import signInBg from "../../assets/bg-signin.svg"
import Input from '../Input'
import Button from '../Button'
import AuthFooterNote from './AuthFooterNote'
import { useNavigate } from 'react-router'
import { motion } from "motion/react"
import useAuth from '../../context/useAuth'
import dashboardPathForUser from "../../utils/authRedirect"

const SignIn = ({ adminOnly = false }) => {
    const navigate = useNavigate()
    const { signin, adminSignin } = useAuth()

    const [form, setForm] = useState({ email: "", password: "" })
    const [rememberMe, setRememberMe] = useState(false)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError("")
        setLoading(true)

        try {
            const user = adminOnly
                ? await adminSignin(form, rememberMe)
                : await signin(form, rememberMe)
            const dashboardPath = dashboardPathForUser(user)
            if (dashboardPath) navigate(dashboardPath, { replace: true })
            else setError("This account is not authorized to access a dashboard.")
        } catch (err) {
            setError(err.response?.data?.message ?? "Something went wrong.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='grid grid-cols-1 md:grid-cols-2 h-screen md:p-0 p-margin_mobile overflow-hidden'>
            <div className={`hidden md:flex md:flex-col bg-cover bg-no-repeat bg-center p-margin_desktop text-white`} style={{ backgroundImage: `url(${signInBg})` }}>
                <h3 className='center w-fit text-xl font-bold gap-2 text-primary-container'> <img src="/favicon.svg" alt="pitchly_logo" width={20} /> Pitchly</h3>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className='text-headline-lg text-5xl pt-4 tracking-wide p-6 w-full'>"The best way to predict the future is to create it."</motion.p>

            </div>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className='md:px-25 md:p-margin_desktop flex flex-col justify-center space-y-4 '>
                <h1 className='font-headline-lg font-bold text-3xl'>{adminOnly ? "Admin Sign In" : "Welcome Back!"}</h1>
                <p className='font-body-md'>{adminOnly ? "Sign in to manage the Pitchly platform." : "Access your premium network and insights."}</p>
                <form onSubmit={handleSubmit} className='space-y-4'>
                    <Input
                        label={"Work Email"}
                        id={"email"}
                        name={"email"}
                        type="email"
                        autoComplete="email"
                        placeholder={"your@email.com"}
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                    <Input
                        label={"Password"}
                        type='password'
                        id={"password"}
                        name={"password"}
                        autoComplete="current-password"
                        placeholder={"Enter Password"}
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="rememberMe" className='flex items-center gap-2 w-fit py-1 cursor-pointer'>
                        <input
                            id="rememberMe"
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                        />
                        <span>Remember Me</span>
                    </label>
                    {error && (
                        <p role="alert" className="font-body-sm text-body-sm text-error">{error}</p>
                    )}
                    <div className='flex gap-5'>
                        <Button variant='primary' type="submit" children={loading ? "Signing In..." : "Sign In"} className='w-full' disabled={loading} />
                        <Button variant='secondary' type="button" children={"Cancel"} className='w-full' onClick={() => { navigate("/") }} />
                    </div>
                </form>
                {adminOnly ? (
                    <div className="flex flex-col items-center gap-2 font-body-sm">
                        <button type="button" className="text-primary-container underline" onClick={() => navigate("/admin/setup")}>
                            Set up the first admin account
                        </button>
                        <button type="button" className="text-primary-container underline" onClick={() => navigate("/auth/signin")}>
                            Go to user sign in
                        </button>
                    </div>
                ) : (
                    <>
                        <p className='center font-body-sm gap-2'>Don't have an Account ?<span className='text-primary-container cursor-pointer underline' onClick={() => navigate('/auth/signup')}>Create Account</span> </p>
                        <p className="center font-body-sm gap-2">
                            Administrator? <button type="button" className="text-primary-container underline" onClick={() => navigate("/admin/login")}>Admin sign in</button>
                        </p>
                    </>
                )}
                <AuthFooterNote />
            </motion.div>
        </div>
    )
}

export default SignIn