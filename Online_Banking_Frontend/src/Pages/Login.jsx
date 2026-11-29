
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

import {
    readAccounts,
    saveAccounts,
    setCurrentAccount
} from '../data/demoData.js'

export default function Login() {

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const submit = async (e) => {

        e.preventDefault()

        setError('')

        if (!username.trim() || !password) {
            setError('Please enter username and password.')
            return
        }

        try {

            setLoading(true)

            // JSON SERVER URL
            // const response = await axios.get(
            //     'http://localhost:3000/accounts'
            // )

            // SQL SERVER URL
            const response = await axios.get(
                'http://localhost:8080/login',
                {
                    params: {
                        username: username.trim(),
                        password: password
                    }
                }
            )

            const account = response.data

            if (!account || !account.accno) {
                setError(
                    'Invalid username or password, or your account is inactive.'
                )
                return
            }

            const loggedInAccount = { ...account }

            delete loggedInAccount.password

            const accounts = readAccounts()

            const index = accounts.findIndex(
                a => String(a.accno) === String(loggedInAccount.accno)
            )

            if (index !== -1) {
                accounts[index] = loggedInAccount
            } else {
                accounts.push(loggedInAccount)
            }

            saveAccounts(accounts)

            setCurrentAccount(loggedInAccount.accno)

            setPassword('')

            navigate('/dashboard')

        } catch (error) {

            console.log(error)

            setError(
                error.response?.data?.message ||
                'Login failed. Please check your credentials and try again.'
            )

        } finally {

            setLoading(false)

        }
    }

    return (

        <div className="container auth-wrap">

            <BackButton
                to="/"
                label="Back to Home"
            />

            <PageHeader
                eyebrow="WELCOME BACK"
                title="Customer login"
                subtitle="Sign in to access your banking dashboard."
            />

            <div className="form-card auth-card">

                <div className="auth-symbol">C</div>

                <form onSubmit={submit}>

                    <label className="form-label">
                        Username
                    </label>

                    <input
                        className="form-control mb-3"
                        type="text"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                    />

                    <label className="form-label">
                        Password
                    </label>

                    <input
                        className="form-control"
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <div className="alert alert-danger mt-3">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100 mt-4"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign in'}
                    </button>

                </form>

                <div className="demo-hint">
                    <strong>Customer Login</strong>
                    <br />
                    Use the username and password created during registration.
                </div>

                <p className="form-foot">
                    New to City Bank? <Link to="/register">Create an account</Link>
                </p>

            </div>

        </div>
    )
}
