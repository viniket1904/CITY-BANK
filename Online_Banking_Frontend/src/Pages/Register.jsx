
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

export default function Register() {

    const [form, setForm] = useState({
        name: '',
        dob: '',
        contact: '',
        age: '',
        gender: '',
        accountType: 'Savings',
        email: '',
        username: '',
        password: ''
    })

    const [message, setMessage] = useState('')
    const [errorMessage, setErrorMessage] = useState(false)
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const change = e => {

        const { name, value } = e.target

        setMessage('')
        setErrorMessage(false)

        if (name === 'dob') {

            let age = ''

            if (value) {

                const birthDate = new Date(value + 'T00:00:00')
                const today = new Date()

                age = today.getFullYear() - birthDate.getFullYear()

                const monthDifference =
                    today.getMonth() - birthDate.getMonth()

                if (
                    monthDifference < 0 ||
                    (monthDifference === 0 &&
                        today.getDate() < birthDate.getDate())
                ) {
                    age--
                }
            }

            setForm({
                ...form,
                dob: value,
                age: age
            })

        } else {

            setForm({
                ...form,
                [name]: value
            })

        }

    }

    const submit = async (e) => {

        e.preventDefault()

        if (loading) {
            return
        }

        setMessage('')
        setErrorMessage(false)

        if (!/^[a-zA-Z ]+$/.test(form.name.trim())) {
            setMessage('Name should contain only letters and spaces.')
            setErrorMessage(true)
            return
        }

        if (!/^[0-9]{10}$/.test(form.contact)) {
            setMessage('Contact number must contain exactly 10 digits.')
            setErrorMessage(true)
            return
        }

        if (!form.dob) {
            setMessage('Please select your date of birth.')
            setErrorMessage(true)
            return
        }

        const birthDate = new Date(form.dob + 'T00:00:00')
        const today = new Date()

        if (birthDate > today) {
            setMessage('Date of birth cannot be in the future.')
            setErrorMessage(true)
            return
        }

        if (!/^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$/.test(form.email.trim())) {
            setMessage('Please enter a valid email address.')
            setErrorMessage(true)
            return
        }

        if (!form.gender) {
            setMessage('Please select your gender.')
            setErrorMessage(true)
            return
        }

        if (!form.accountType) {
            setMessage('Please select an account type.')
            setErrorMessage(true)
            return
        }

        if (!form.username.trim()) {
            setMessage('Username is required.')
            setErrorMessage(true)
            return
        }

        if (form.password.length < 8) {
            setMessage('Password must contain at least 8 characters.')
            setErrorMessage(true)
            return
        }

        try {

            setLoading(true)

            const account = {
                name: form.name.trim(),
                email: form.email.trim(),
                dob: form.dob,
                contact: Number(form.contact),
                age: Number(form.age),
                gender: form.gender,
                accountType: form.accountType,
                username: form.username.trim(),
                password: form.password
            }

            // JSON SERVER URL
            // await axios.post(
            //     'http://localhost:3000/accounts',
            //     account
            // )

            // SQL SERVER URL
            await axios.post(
                'http://localhost:8080/createAccount',
                account
            )

            setMessage('Account created successfully. You can now log in.')
            setErrorMessage(false)

            setForm({
                name: '',
                dob: '',
                contact: '',
                age: '',
                gender: '',
                accountType: 'Savings',
                email: '',
                username: '',
                password: ''
            })

            setTimeout(() => {
                navigate('/login', { replace: true })
            }, 1200)

        } catch (error) {

            console.log(error)

            const responseMessage =
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.response?.data

            setMessage(
                typeof responseMessage === 'string'
                    ? responseMessage
                    : 'Unable to create account. Please try again.'
            )

            setErrorMessage(true)

        } finally {

            setLoading(false)

        }

    }

    return (

        <div className="container narrow-page">

            <BackButton
                to="/"
                label="Back to Home"
            />

            <PageHeader
                eyebrow="JOIN CITY BANK"
                title="Create your account"
                subtitle="A few details to get your banking journey started."
            />

            <div className="form-card">

                <form onSubmit={submit}>

                    <div className="form-section-title">
                        Personal details
                    </div>

                    <div className="row g-3">

                        <div className="col-md-6">
                            <label className="form-label">Full name</label>
                            <input
                                className="form-control"
                                type="text"
                                name="name"
                                value={form.name}
                                onChange={change}
                                pattern="[A-Za-z ]+"
                                title="Name should contain only letters and spaces."
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Date of birth</label>
                            <input
                                className="form-control"
                                type="date"
                                name="dob"
                                value={form.dob}
                                max={new Date().toLocaleDateString('en-CA')}
                                onChange={change}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Age</label>
                            <input
                                className="form-control"
                                type="number"
                                name="age"
                                value={form.age}
                                readOnly
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Contact number</label>
                            <input
                                className="form-control"
                                type="tel"
                                name="contact"
                                value={form.contact}
                                onChange={change}
                                maxLength="10"
                                pattern="[0-9]{10}"
                                title="Contact number must contain exactly 10 digits."
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Email address</label>
                            <input
                                className="form-control"
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={change}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Gender</label>
                            <select
                                className="form-select"
                                name="gender"
                                value={form.gender}
                                onChange={change}
                                required
                            >
                                <option value="">Select gender</option>
                                <option>Male</option>
                                <option>Female</option>
                                <option>Other</option>
                            </select>
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Account type</label>
                            <select
                                className="form-select"
                                name="accountType"
                                value={form.accountType}
                                onChange={change}
                                required
                            >
                                <option value="Savings">Savings</option>
                                <option value="Current">Current</option>
                            </select>
                        </div>

                    </div>

                    <div className="form-section-title mt-4">
                        Login details
                    </div>

                    <div className="row g-3">

                        <div className="col-md-6">
                            <label className="form-label">Username</label>
                            <input
                                className="form-control"
                                name="username"
                                value={form.username}
                                onChange={change}
                                required
                            />
                        </div>

                        <div className="col-md-6">
                            <label className="form-label">Password</label>
                            <input
                                className="form-control"
                                type="password"
                                name="password"
                                minLength="8"
                                value={form.password}
                                onChange={change}
                                required
                            />
                        </div>

                    </div>

                    {message && (
                        <div className={`alert ${
                            errorMessage ? 'alert-danger' : 'alert-success'
                        } mt-3 mb-0`}>
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary w-100 mt-4 btn-lg"
                        disabled={loading}
                    >
                        {loading ? 'Creating account...' : 'Create account'}
                    </button>

                    <p className="form-foot">
                        Already registered? <Link to="/login">Sign in</Link>
                    </p>

                </form>

            </div>

        </div>
    )
}
