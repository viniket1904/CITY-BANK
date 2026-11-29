
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import axios from 'axios'

import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

import {
    currentAccount,
    readAccounts,
    saveAccounts,
    money
} from '../data/demoData.js'

// Calculate age accurately from date of birth
const calculateAge = dob => {

    if (!dob) return ''

    const [year, month, day] = dob.split('-').map(Number)

    if (!year || !month || !day) return ''

    const today = new Date()

    let age = today.getFullYear() - year

    const currentMonth = today.getMonth() + 1
    const currentDay = today.getDate()

    if (
        currentMonth < month ||
        (currentMonth === month && currentDay < day)
    ) {
        age--
    }

    return age >= 0 ? age : ''
}

export default function Profile() {

    const a = currentAccount()

    const [profile, setProfile] = useState(a || {})
    const [editing, setEditing] = useState(false)
    const [form, setForm] = useState(a || {})
    const [saved, setSaved] = useState(false)
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {

        if (!a) {
            setLoading(false)
            return
        }

        const getProfile = async () => {

            try {

                const response = await axios.get(
                    `http://localhost:8080/viewProfile/${a.accno}`
                )

                const account = { ...response.data }

                if (!account || !account.accno) {
                    setProfile({})
                    setForm({})
                    return
                }

                delete account.password

                setProfile(account)
                setForm(account)

                const accounts = readAccounts()

                const updatedAccounts = accounts.map(x =>
                    String(x.accno) === String(account.accno)
                        ? { ...x, ...account }
                        : x
                )

                saveAccounts(updatedAccounts)

            } catch (error) {

                console.log(error)
                setMessage('Unable to load profile details.')

            } finally {

                setLoading(false)

            }
        }

        getProfile()

    }, [a?.accno])

    if (!a) {
        return <Navigate to="/login" replace />
    }

    // Update form and automatically calculate age when DOB changes
    const update = e => {

        const { name, value } = e.target

        setForm(prev => {

            if (name === 'dob') {
                return {
                    ...prev,
                    dob: value,
                    age: calculateAge(value)
                }
            }

            return {
                ...prev,
                [name]: value
            }

        })

    }

    const cancelEdit = () => {

        setForm(profile)
        setEditing(false)
        setMessage('')

    }

    const save = async () => {

        try {

            setMessage('')
            setSaved(false)

            const updatedAccount = {
                ...profile,
                name: form.name,
                email: form.email,
                dob: form.dob,
                contact: Number(form.contact),
                age: calculateAge(form.dob),
                gender: form.gender,

                // Customer account type remains unchanged
                accountType: profile.accountType
            }

            const response = await axios.put(
                'http://localhost:8080/updateCustomer',
                updatedAccount
            )

            const updatedProfile = { ...response.data }

            delete updatedProfile.password

            setProfile(updatedProfile)
            setForm(updatedProfile)

            const accounts = readAccounts()

            const updatedAccounts = accounts.map(x =>
                String(x.accno) === String(updatedProfile.accno)
                    ? { ...x, ...updatedProfile }
                    : x
            )

            saveAccounts(updatedAccounts)

            setEditing(false)
            setSaved(true)
            setMessage('')

        } catch (error) {

            console.log(error)

            setMessage(
                error.response?.data?.message ||
                'Unable to update profile. Please check your details.'
            )

        }
    }

    if (loading) {

        return (
            <div className="container narrow-page">

                <BackButton
                    to="/dashboard"
                    label="Back to Dashboard"
                />

                <p className="text-center">
                    Loading profile...
                </p>

            </div>
        )

    }

    return (

        <div className="container narrow-page">

            <BackButton
                to="/dashboard"
                label="Back to Dashboard"
            />

            <PageHeader
                title="My profile"
                subtitle="Your personal and account information."
            />

            <div className="profile-panel">

                <div className="profile-top">

                    <div className="avatar">
                        {(profile.name || profile.username || 'U')
                            .charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <h4>{profile.name || profile.username}</h4>

                        <span className="pill-status">
                            {profile.accountType} account
                        </span>

                        <span className={`badge ms-2 ${
                            profile.status === 'ACTIVE'
                                ? 'bg-success'
                                : 'bg-danger'
                        }`}>
                            {profile.status || 'INACTIVE'}
                        </span>
                    </div>

                    <button
                        className="btn btn-outline-light ms-auto"
                        onClick={editing ? cancelEdit : () => {
                            setForm(profile)
                            setEditing(true)
                            setSaved(false)
                            setMessage('')
                        }}
                    >
                        {editing ? 'Cancel' : 'Edit profile'}
                    </button>

                </div>

                {saved && (
                    <div className="alert alert-success m-3">
                        Profile updated successfully.
                    </div>
                )}

                {message && (
                    <div className="alert alert-danger m-3">
                        {message}
                    </div>
                )}

                <div className="p-4">

                    {editing ? (

                        <div className="row g-3">

                            {[
                                ['name', 'Full name'],
                                ['email', 'Email'],
                                ['contact', 'Contact'],
                                ['dob', 'Date of birth'],
                                ['age', 'Age']
                            ].map(([n, l]) => (

                                <div className="col-md-6" key={n}>

                                    <label className="form-label">
                                        {l}
                                    </label>

                                    <input
                                        className="form-control"
                                        name={n}
                                        type={
                                            n === 'email' ? 'email' :
                                            n === 'dob' ? 'date' :
                                            'text'
                                        }
                                        value={form[n] ?? ''}
                                        onChange={update}
                                        readOnly={n === 'age'}
                                    />

                                </div>

                            ))}

                            <div className="col-md-6">

                                <label className="form-label">
                                    Gender
                                </label>

                                <select
                                    className="form-select"
                                    name="gender"
                                    value={form.gender || ''}
                                    onChange={update}
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>

                            </div>

                            <div className="col-12">

                                <button
                                    className="btn btn-primary"
                                    onClick={save}
                                >
                                    Save changes
                                </button>

                            </div>

                        </div>

                    ) : (

                        <div className="row g-4">

                            {[
                                ['Full name', profile.name],
                                ['Email', profile.email],
                                ['Account number', profile.accno],
                                ['Username', profile.username],
                                ['Date of birth', profile.dob],
                                ['Contact number', profile.contact],
                                ['Age', `${profile.age} years`],
                                ['Gender', profile.gender],
                                ['Account type', profile.accountType],
                                ['Account status', profile.status || 'INACTIVE']
                            ].map(([l, v]) => (

                                <div className="col-sm-6" key={l}>

                                    <div className="info-label">
                                        {l}
                                    </div>

                                    <div className="info-value">
                                        {v || '—'}
                                    </div>

                                </div>

                            ))}

                            <div className="col-12">

                                <div className="profile-balance">
                                    <span>Available balance</span>

                                    <strong>
                                        {money(profile.balance)}
                                    </strong>
                                </div>

                            </div>

                        </div>

                    )}

                </div>

            </div>

        </div>

    )

}
