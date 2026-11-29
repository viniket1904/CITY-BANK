
import { useEffect, useRef, useState } from 'react'
import { Navigate } from 'react-router-dom'
import axios from 'axios'

import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

import {
    money,
    readAccounts,
    saveAccounts
} from '../data/demoData.js'

// Convert DOB into the format required by HTML date inputs.
const formatDateForInput = (dob) => {
    if (!dob) return ''

    const value = String(dob)

    if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
        return value.substring(0, 10)
    }

    const date = new Date(value)

    if (Number.isNaN(date.getTime())) return ''

    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')

    return `${year}-${month}-${day}`
}

// Calculate the exact age using DOB, month and day.
const calculateAge = (dob) => {
    if (!dob) return ''

    const value = formatDateForInput(dob)

    if (!value) return ''

    const [year, month, day] = value.split('-').map(Number)

    const birthDate = new Date(year, month - 1, day)

    // Reject invalid calendar dates.
    if (
        birthDate.getFullYear() !== year ||
        birthDate.getMonth() !== month - 1 ||
        birthDate.getDate() !== day
    ) {
        return ''
    }

    const today = new Date()

    let age = today.getFullYear() - year

    if (
        today.getMonth() < month - 1 ||
        (
            today.getMonth() === month - 1 &&
            today.getDate() < day
        )
    ) {
        age--
    }

    return age >= 0 ? age : ''
}

export default function Customers() {

    const [customers, setCustomers] = useState([])
    const [number, setNumber] = useState('')
    const [customer, setCustomer] = useState(null)
    const [form, setForm] = useState(null)

    const [msg, setMsg] = useState('')
    const [error, setError] = useState('')

    const [loading, setLoading] = useState(true)
    const [searchLoading, setSearchLoading] = useState(false)
    const [saving, setSaving] = useState(false)
    const [statusLoading, setStatusLoading] = useState(false)

    const detailsRef = useRef(null)

    const isAdmin = localStorage.getItem('bank-admin') === 'true'

    const safeCustomer = (data) => {
        if (!data) return null

        const safeData = { ...data }
        delete safeData.password

        return safeData
    }

    const prepareCustomer = (data) => {
        const safeData = safeCustomer(data)

        if (!safeData) return null

        return {
            ...safeData,
            dob: formatDateForInput(safeData.dob),
            age: calculateAge(safeData.dob)
        }
    }

    const recordActivity = (action, description) => {

        try {

            const previous = JSON.parse(
                localStorage.getItem('bank-admin-activity') || '[]'
            )

            const updated = [
                {
                    id: Date.now(),
                    action,
                    description,
                    timestamp: new Date().toISOString()
                },
                ...previous
            ].slice(0, 20)

            localStorage.setItem(
                'bank-admin-activity',
                JSON.stringify(updated)
            )

        } catch (error) {
            console.log('Unable to save activity:', error)
        }
    }

    const loadCustomers = async () => {

        try {

            setLoading(true)
            setError('')

            const response = await axios.get(
                'http://localhost:8080/allCustomers'
            )

            if (Array.isArray(response.data)) {

                const safeList = response.data.map(safeCustomer)

                setCustomers(safeList)

            } else {

                setError('Invalid customer data received from server.')

            }

        } catch (error) {

            console.log(error)
            setError('Unable to load all customers.')

        } finally {

            setLoading(false)

        }
    }

    useEffect(() => {

        if (isAdmin) {
            loadCustomers()
        }

    }, [isAdmin])

    useEffect(() => {

        if (customer && detailsRef.current) {
            detailsRef.current.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }

    }, [customer])

    if (!isAdmin) {
        return <Navigate to="/admin" replace />
    }

    const search = async () => {

        if (!/^\d{10}$/.test(number.trim())) {

            setCustomer(null)
            setForm(null)
            setMsg('')
            setError('Please enter a valid 10-digit account number.')

            return
        }

        try {

            setSearchLoading(true)
            setError('')
            setMsg('')
            setCustomer(null)
            setForm(null)

            const response = await axios.get(
                `http://localhost:8080/searchCustomer/${number.trim()}`
            )

            const result = response.data

            const found = Array.isArray(result)
                ? result.length > 0 ? prepareCustomer(result[0]) : null
                : result && result.accno
                    ? prepareCustomer(result)
                    : null

            if (found) {

                setCustomer(found)
                setForm({ ...found })

                recordActivity(
                    'Customer searched',
                    `Admin searched for account ${found.accno}`
                )

                setMsg('Customer found.')

            } else {

                setMsg('No customer found with that account number.')

            }

        } catch (error) {

            console.log(error)

            setError('Unable to search customer. Please try again.')

        } finally {

            setSearchLoading(false)

        }
    }

    const viewDetails = (selectedCustomer) => {

        const safeData = prepareCustomer(selectedCustomer)

        setCustomer(safeData)
        setForm({ ...safeData })

        setError('')
        setMsg('Customer details loaded.')

        recordActivity(
            'Customer viewed',
            `Admin viewed ${safeData.name || 'customer'} (Account: ${safeData.accno})`
        )

    }

    // Automatically calculate Age whenever DOB changes.
    const change = (e) => {

        const { name, value } = e.target

        if (name === 'dob') {

            const calculatedAge = calculateAge(value)

            setForm(previous => ({
                ...previous,
                dob: value,
                age: calculatedAge
            }))

            return
        }

        setForm(previous => ({
            ...previous,
            [name]: value
        }))

    }

    const save = async () => {

        if (!customer || !form) return

        try {

            setSaving(true)
            setError('')
            setMsg('')

            const calculatedAge = calculateAge(form.dob)

            if (!form.dob || calculatedAge === '') {
                setError('Please enter a valid date of birth.')
                return
            }

            const selectedDate = new Date(`${form.dob}T00:00:00`)

            if (selectedDate > new Date()) {
                setError('Date of birth cannot be in the future.')
                return
            }

            const updatedDetails = {
                ...customer,
                name: form.name,
                contact: Number(form.contact),
                email: form.email,
                dob: form.dob,
                age: calculatedAge,
                gender: form.gender,
                accountType: form.accountType,
                username: form.username
            }

            // Admin update endpoint: account type can be changed by admin.
            const response = await axios.put(
                'http://localhost:8080/admin/updateCustomer',
                updatedDetails,
                {
                    params: {
                        username: 'admin',
                        password: 'admin123'
                    }
                }
            )

            const updatedCustomer = prepareCustomer(response.data)

            setCustomer(updatedCustomer)
            setForm({ ...updatedCustomer })

            const updatedList = customers.map(item =>
                String(item.accno) === String(updatedCustomer.accno)
                    ? updatedCustomer
                    : item
            )

            setCustomers(updatedList)

            const accounts = readAccounts()

            const updatedAccounts = accounts.map(item =>
                String(item.accno) === String(updatedCustomer.accno)
                    ? { ...item, ...updatedCustomer }
                    : item
            )

            saveAccounts(updatedAccounts)

            recordActivity(
                'Customer updated',
                `Admin updated ${updatedCustomer.name || 'customer'} (Account: ${updatedCustomer.accno})`
            )

            setMsg('Customer details updated successfully.')

        } catch (error) {

            console.log(error)

            setError(
                typeof error.response?.data === 'string'
                    ? error.response.data
                    : 'Unable to update customer details. Please check the entered information.'
            )

        } finally {

            setSaving(false)

        }
    }

    const updateStatus = async (status) => {

        if (!customer) return

        try {

            setStatusLoading(true)
            setError('')
            setMsg('')

            const response = await axios.put(
                `http://localhost:8080/updateCustomerStatus/${customer.accno}`,
                null,
                {
                    params: {
                        status,
                        username: 'admin',
                        password: 'admin123'
                    }
                }
            )

            if (response.data === true) {

                const updatedCustomer = {
                    ...customer,
                    status
                }

                setCustomer(updatedCustomer)
                setForm(updatedCustomer)

                setCustomers(previous =>
                    previous.map(item =>
                        String(item.accno) === String(customer.accno)
                            ? updatedCustomer
                            : item
                    )
                )

                const accounts = readAccounts()

                const updatedAccounts = accounts.map(item =>
                    String(item.accno) === String(customer.accno)
                        ? { ...item, status }
                        : item
                )

                saveAccounts(updatedAccounts)

                recordActivity(
                    `Account ${status.toLowerCase()}`,
                    `Admin changed account ${customer.accno} to ${status}`
                )

                setMsg(
                    `Customer account ${status.toLowerCase()} successfully.`
                )

            } else {

                setError('Unable to update customer account status.')

            }

        } catch (error) {

            console.log(error)
            setError('Unable to update customer account status.')

        } finally {

            setStatusLoading(false)

        }
    }

    return (

        <div className="container customer-management-wrap">

            <BackButton
                to="/admin/dashboard"
                label="Back to Admin Dashboard"
            />

            <PageHeader
                eyebrow="ADMINISTRATION"
                title="Customer management"
                subtitle="View all registered customers, search accounts and manage customer details."
            />

            {/* SEARCH CUSTOMER */}

            <div className="form-card customer-search-card">

                <h5 className="customer-section-title">
                    Search customer
                </h5>

                <label className="form-label">
                    Account number
                </label>

                <div className="input-group">

                    <input
                        className="form-control"
                        type="text"
                        inputMode="numeric"
                        maxLength="10"
                        value={number}
                        onChange={e => setNumber(e.target.value)}
                        placeholder="Enter 10-digit account number"
                    />

                    <button
                        className="btn btn-primary"
                        type="button"
                        onClick={search}
                        disabled={searchLoading}
                    >
                        {searchLoading ? 'Searching...' : 'Search'}
                    </button>

                </div>

                {msg && (
                    <div className="alert alert-success mt-3">
                        {msg}
                    </div>
                )}

                {error && (
                    <div className="alert alert-danger mt-3">
                        {error}
                    </div>
                )}

            </div>

            {/* ALL CUSTOMERS */}

            <section className="form-card all-customers-card">

                <div className="customers-heading">
                    <div>
                        <h4>All registered customers</h4>
                        <p>
                            Complete list of customer accounts.
                        </p>
                    </div>

                    <div className="customers-count">
                        <i className="bi bi-people-fill"></i>
                        {customers.length} Customers
                    </div>
                </div>

                {loading ? (

                    <div className="customers-loading">
                        Loading customer records...
                    </div>

                ) : customers.length === 0 ? (

                    <div className="customers-empty">
                        No customer records found.
                    </div>

                ) : (

                    <div className="table-responsive">

                        <table className="table customer-table align-middle">

                            <thead>
                                <tr>
                                    <th>Account number</th>
                                    <th>Customer name</th>
                                    <th>Email</th>
                                    <th>Contact</th>
                                    <th>Account type</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {customers.map((item, index) => (

                                    <tr key={item.accno || index}>

                                        <td>{item.accno}</td>

                                        <td>{item.name}</td>

                                        <td>{item.email}</td>

                                        <td>{item.contact}</td>

                                        <td>{item.accountType}</td>

                                        <td>
                                            <span className={`badge ${
                                                item.status === 'ACTIVE'
                                                    ? 'bg-success'
                                                    : 'bg-danger'
                                            }`}>
                                                {item.status || 'INACTIVE'}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                type="button"
                                                className="btn btn-sm btn-primary"
                                                onClick={() => viewDetails(item)}
                                            >
                                                View Details
                                            </button>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

            {/* CUSTOMER DETAILS */}

            {customer && form && (

                <section
                    className="form-card customer-details-card"
                    ref={detailsRef}
                >

                    <div className="customers-heading">

                        <div>
                            <span className="customer-details-eyebrow">
                                CUSTOMER INFORMATION
                            </span>

                            <h4>Customer details</h4>

                            <p>
                                Account number: {customer.accno}
                            </p>
                        </div>

                        <span className={`badge ${
                            customer.status === 'ACTIVE'
                                ? 'bg-success'
                                : 'bg-danger'
                        }`}>
                            {customer.status || 'INACTIVE'}
                        </span>

                    </div>

                    <div className="row g-3">

                        {[
                            ['name', 'Full name'],
                            ['contact', 'Contact'],
                            ['email', 'Email'],
                            ['dob', 'Date of birth'],
                            ['age', 'Age'],
                            ['gender', 'Gender'],
                            ['accountType', 'Account type'],
                            ['username', 'Username']
                        ].map(([field, label]) => (

                            <div className="col-md-6" key={field}>

                                <label className="form-label">
                                    {label}
                                </label>

                                {field === 'dob' ? (

                                    <input
                                        type="date"
                                        className="form-control"
                                        name="dob"
                                        value={form.dob || ''}
                                        max={formatDateForInput(new Date().toISOString())}
                                        onChange={change}
                                    />

                                ) : field === 'age' ? (

                                    <>
                                        <input
                                            type="number"
                                            className="form-control"
                                            name="age"
                                            value={form.age ?? ''}
                                            readOnly
                                        />

                                        <small className="text-secondary">
                                            Age is automatically calculated from date of birth.
                                        </small>
                                    </>

                                ) : field === 'accountType' ? (

                                    <select
                                        className="form-select"
                                        name="accountType"
                                        value={form.accountType || ''}
                                        onChange={change}
                                    >
                                        <option value="">Select account type</option>
                                        <option value="Savings">Savings</option>
                                        <option value="Current">Current</option>
                                    </select>

                                ) : field === 'gender' ? (

                                    <select
                                        className="form-select"
                                        name="gender"
                                        value={form.gender || ''}
                                        onChange={change}
                                    >
                                        <option value="">Select gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>

                                ) : (

                                    <input
                                        className="form-control"
                                        name={field}
                                        value={form[field] ?? ''}
                                        onChange={change}
                                    />

                                )}

                            </div>

                        ))}

                        <div className="col-12">

                            <div className="customer-balance-box">

                                <span>Current balance</span>

                                <strong>
                                    {money(customer.balance)}
                                </strong>

                            </div>

                        </div>

                    </div>

                    <button
                        type="button"
                        className="btn btn-primary mt-4"
                        onClick={save}
                        disabled={saving || statusLoading}
                    >
                        {saving ? 'Updating...' : 'Update customer'}
                    </button>

                    <hr className="my-4" />

                    <h6 className="customer-status-heading">
                        Account status management
                    </h6>

                    {customer.status === 'ACTIVE' ? (

                        <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => updateStatus('INACTIVE')}
                            disabled={statusLoading || saving}
                        >
                            {statusLoading ? 'Updating...' : 'Deactivate account'}
                        </button>

                    ) : (

                        <button
                            type="button"
                            className="btn btn-success"
                            onClick={() => updateStatus('ACTIVE')}
                            disabled={statusLoading || saving}
                        >
                            {statusLoading ? 'Updating...' : 'Activate account'}
                        </button>

                    )}

                </section>

            )}

            <style>{`

                .customer-management-wrap {
                    max-width: 1150px;
                    padding-top: 35px;
                    padding-bottom: 55px;
                }

                .customer-search-card,
                .all-customers-card,
                .customer-details-card {
                    margin-bottom: 25px;
                    scroll-margin-top: 100px;
                }

                .customer-section-title {
                    font-weight: 750;
                    margin-bottom: 20px;
                }

                .customers-heading {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 15px;
                    margin-bottom: 22px;
                }

                .customers-heading h4 {
                    font-size: 19px;
                    font-weight: 800;
                    margin-bottom: 5px;
                    color: #17243b;
                }

                .customers-heading p {
                    font-size: 13px;
                    color: #59677e;
                    margin: 0;
                }

                .customers-count {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                    padding: 11px 15px;
                    border-radius: 10px;
                    color: #315fd6;
                    background: #edf3ff;
                    font-size: 13px;
                    font-weight: 750;
                    white-space: nowrap;
                }

                .customers-count i {
                    font-size: 19px;
                }

                .customer-table {
                    min-width: 850px;
                    margin-bottom: 0;
                }

                .customer-table thead th {
                    background: #edf3ff;
                    color: #315fd6;
                    font-size: 12px;
                    font-weight: 800;
                    white-space: nowrap;
                    padding: 14px;
                    border-bottom: 1px solid #dce7ff;
                }

                .customer-table tbody td {
                    color: #26364d;
                    font-size: 13px;
                    padding: 13px;
                    border-color: #e8edf5;
                }

                .customer-table tbody tr:hover {
                    background: #f7f9ff;
                }

                .customers-loading,
                .customers-empty {
                    text-align: center;
                    padding: 35px 15px;
                    color: #59677e;
                    font-size: 14px;
                }

                .customer-details-eyebrow {
                    display: block;
                    color: #315fd6;
                    font-size: 11px;
                    font-weight: 800;
                    letter-spacing: 1px;
                    margin-bottom: 7px;
                }

                .customer-balance-box {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    padding: 18px;
                    border-radius: 12px;
                    background: #edf3ff;
                    color: #315fd6;
                }

                .customer-balance-box span {
                    font-size: 12px;
                    font-weight: 700;
                }

                .customer-balance-box strong {
                    font-size: 24px;
                    font-weight: 800;
                }

                .customer-status-heading {
                    font-weight: 750;
                    margin-bottom: 15px;
                }

                /* DARK MODE */

                [data-theme="dark"] .customers-heading h4,
                [data-theme="dark"] .customer-section-title,
                [data-theme="dark"] .customer-status-heading {
                    color: #f1f5ff;
                }

                [data-theme="dark"] .customers-heading p {
                    color: #c1cee1;
                }

                [data-theme="dark"] .customers-count {
                    color: #c3d6ff;
                    background: #30466b;
                }

                [data-theme="dark"] .customer-table {
                    --bs-table-bg: #1c293d;
                    --bs-table-color: #e0e8f5;
                    --bs-table-border-color: #3b4b63;
                    --bs-table-hover-bg: #263a55;
                    --bs-table-hover-color: #ffffff;
                    color: #e0e8f5;
                }

                [data-theme="dark"] .customer-table thead th {
                    color: #c3d6ff;
                    background: #30466b;
                    border-color: #49658e;
                }

                [data-theme="dark"] .customer-table tbody td {
                    color: #e0e8f5;
                    border-color: #3b4b63;
                }

                [data-theme="dark"] .customer-table tbody tr:hover {
                    background: #263a55;
                    color: #ffffff;
                }

                [data-theme="dark"] .customers-loading,
                [data-theme="dark"] .customers-empty {
                    color: #c1cee1;
                }

                [data-theme="dark"] .customer-details-eyebrow {
                    color: #9bbaff;
                }

                [data-theme="dark"] .customer-balance-box {
                    background: #30466b;
                    color: #c3d6ff;
                }

                [data-theme="dark"] .customer-search-card .form-label,
                [data-theme="dark"] .customer-details-card .form-label {
                    color: #e0e8f5;
                }

                [data-theme="dark"] .customer-search-card .form-control,
                [data-theme="dark"] .customer-details-card .form-control,
                [data-theme="dark"] .customer-details-card .form-select {
                    background: #111b2b;
                    border-color: #49658e;
                    color: #f1f5ff;
                }

                [data-theme="dark"] .customer-search-card .form-control::placeholder {
                    color: #aab9cf;
                }

                @media (max-width: 767px) {
                    .customer-management-wrap {
                        padding-top: 22px;
                    }

                    .customers-heading {
                        align-items: flex-start;
                        flex-direction: column;
                    }
                }

            `}</style>

        </div>
    )
}
