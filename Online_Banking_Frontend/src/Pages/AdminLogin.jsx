
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

export default function AdminLogin() {

    const [u, setU] = useState('')
    const [p, setP] = useState('')
    const [err, setErr] = useState('')
    const [loading, setLoading] = useState(false)

    const nav = useNavigate()

    const submit = async (e) => {

        e.preventDefault()

        setErr('')

        if (!u.trim() || !p) {
            setErr('Please enter username and password.')
            return
        }

        try {

            setLoading(true)

            // JSON SERVER URL
            // Admin login was checked directly in React.

            // SQL SERVER URL
            const response = await axios.get(
                'http://localhost:8080/adminLogin',
                {
                    params: {
                        username: u.trim(),
                        password: p
                    }
                }
            )

            if (response.data === true) {

                localStorage.setItem('bank-admin', 'true')

                setU('')
                setP('')

                nav('/admin/dashboard', { replace: true })

            } else {

                setErr('Invalid admin credentials.')

            }

        } catch (error) {

            console.log(error)

            setErr('Admin login failed. Please try again.')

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
                eyebrow="ADMINISTRATION"
                title="Admin login"
                subtitle="Authorized access to customer management."
            />

            <div className="form-card auth-card">

                <div className="auth-symbol admin-symbol">
                    ⌘
                </div>

                <form onSubmit={submit}>

                    <label className="form-label">
                        Admin username
                    </label>

                    <input
                        className="form-control mb-3"
                        type="text"
                        value={u}
                        onChange={e => setU(e.target.value)}
                        required
                    />

                    <label className="form-label">
                        Password
                    </label>

                    <input
                        className="form-control"
                        type="password"
                        value={p}
                        onChange={e => setP(e.target.value)}
                        required
                    />

                    {err && (
                        <div className="alert alert-danger mt-3">
                            {err}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100 mt-4"
                        disabled={loading}
                    >
                        {loading ? 'Please wait...' : 'Continue to admin'}
                    </button>

                </form>

                <div className="demo-hint">

                    <strong>Demo admin</strong>

                    <br />

                    Username: admin &nbsp; | &nbsp; Password: admin123

                </div>

            </div>

        </div>

    )
}
