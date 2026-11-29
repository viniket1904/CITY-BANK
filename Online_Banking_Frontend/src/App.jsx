
import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './Components/Navbar.jsx'
import Footer from './Components/Footer.jsx'

import Home from './Pages/Home.jsx'
import Register from './Pages/Register.jsx'
import Login from './Pages/Login.jsx'
import Dashboard from './Pages/Dashboard.jsx'
import Profile from './Pages/Profile.jsx'
import Balance from './Pages/Balance.jsx'
import Money from './Pages/Money.jsx'
import Transactions from './Pages/Transactions.jsx'

import AdminLogin from './Pages/AdminLogin.jsx'
import AdminDashboard from './Pages/AdminDashboard.jsx'
import Customers from './Pages/Customers.jsx'

import NotFound from './Pages/NotFound.jsx'

export default function App() {

    const [theme, setTheme] = useState(
        localStorage.getItem('bank-theme') || 'light'
    )

    useEffect(() => {

        document.documentElement.dataset.theme = theme

        localStorage.setItem('bank-theme', theme)

    }, [theme])

    const toggleTheme = () => {
        setTheme(t => t === 'light' ? 'dark' : 'light')
    }

    return (

        <div className="app-shell">

            <Navbar
                theme={theme}
                toggleTheme={toggleTheme}
            />

            <main className="page-main">

                <Routes>

                    <Route path="/" element={<Home />} />

                    <Route path="/register" element={<Register />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/dashboard" element={<Dashboard />} />

                    <Route path="/profile" element={<Profile />} />

                    <Route path="/balance" element={<Balance />} />

                    <Route
                        path="/deposit"
                        element={<Money type="Deposit" />}
                    />

                    <Route
                        path="/withdraw"
                        element={<Money type="Withdraw" />}
                    />

                    <Route
                        path="/transactions"
                        element={<Transactions />}
                    />

                    <Route path="/admin" element={<AdminLogin />} />

                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin/customers"
                        element={<Customers />}
                    />

                    <Route path="*" element={<NotFound />} />

                </Routes>

            </main>

            <Footer />

        </div>
    )
}
