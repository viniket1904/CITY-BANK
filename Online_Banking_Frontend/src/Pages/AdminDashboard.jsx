
import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import axios from 'axios'

import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

export default function AdminDashboard() {

    const navigate = useNavigate()

    const isAdmin = localStorage.getItem('bank-admin') === 'true'

    const [customers, setCustomers] = useState([])
    const [accountNumber, setAccountNumber] = useState('')
    const [searchResult, setSearchResult] = useState(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [refreshing, setRefreshing] = useState(false)

    useEffect(() => {
        if (isAdmin) {
            loadCustomers()
        }
    }, [])

    const loadCustomers = async () => {

        try {

            setRefreshing(true)

            const response = await axios.get(
                'http://localhost:8080/allCustomers'
            )

            setCustomers(
                Array.isArray(response.data) ? response.data : []
            )

        } catch (err) {

            console.error('Customer loading error:', err)
            setError('Unable to load customer information.')

        } finally {

            setRefreshing(false)

        }
    }

    const activeCustomers = customers.filter(
        customer =>
            String(customer.status || 'ACTIVE').toUpperCase() === 'ACTIVE'
    )

    const inactiveCustomers = customers.filter(
        customer =>
            String(customer.status || '').toUpperCase() === 'INACTIVE'
    )

    const totalMoney = customers.reduce(
        (total, customer) => total + Number(customer.balance || 0),
        0
    )

    const formattedTotalMoney = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 2
    }).format(totalMoney)

    // Collect transactions from all customer accounts
    const allTransactions = customers.flatMap(customer =>

        (Array.isArray(customer.tlist) ? customer.tlist : []).map(transaction => ({
            ...transaction,
            customerName: customer.name,
            accountNumber: customer.accno
        }))

    ).sort((a, b) => {

        return new Date(b.traDate) - new Date(a.traDate)

    })

    const formatAmount = amount => {

        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 2
        }).format(Number(amount || 0))

    }

    const formatDate = date => {

        if (!date) return 'N/A'

        const parsedDate = new Date(date)

        if (isNaN(parsedDate.getTime())) return date

        return parsedDate.toLocaleString('en-IN')

    }

    const searchCustomer = async (e) => {

        e.preventDefault()

        setError('')
        setSearchResult(null)

        if (!accountNumber.trim()) {
            setError('Please enter an account number.')
            return
        }

        try {

            setLoading(true)

            const response = await axios.get(
                `http://localhost:8080/searchCustomer/${accountNumber.trim()}`
            )

            const data = response.data

            const customer = Array.isArray(data)
                ? data[0]
                : data

            if (customer) {

                const safeCustomer = { ...customer }
                delete safeCustomer.password

                setSearchResult(safeCustomer)

            } else {

                setError('Customer not found.')

            }

        } catch (err) {

            console.error('Search error:', err)
            setError('Customer not found or search failed.')

        } finally {

            setLoading(false)

        }
    }

    const handleLogout = () => {

        localStorage.removeItem('bank-admin')
        navigate('/admin', { replace: true })

    }

    if (!isAdmin) {
        return <Navigate to="/admin" replace />
    }

    return (

        <div className="container py-4 admin-dashboard">

            <BackButton
                to="/"
                label="Back to Home"
            />

            <PageHeader
                eyebrow="CITY BANK ADMINISTRATION"
                title="Admin Dashboard"
                subtitle="Manage customers and monitor banking accounts."
            />

            <div className="admin-welcome">

                <div>
                    <div className="admin-welcome-label">
                        ADMIN CONTROL PANEL
                    </div>

                    <h2>Welcome, Administrator</h2>

                    <p>
                        Manage customer accounts and monitor account activity.
                    </p>
                </div>

                <button
                    type="button"
                    className="admin-logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

            <div className="admin-section-heading">
                <h3>Customer Overview</h3>

                <button
                    type="button"
                    className="admin-refresh-button"
                    onClick={loadCustomers}
                    disabled={refreshing}
                >
                    {refreshing ? 'Refreshing...' : '↻ Refresh'}
                </button>
            </div>

            <div className="admin-stats-grid">

                <div className="admin-stat-card">
                    <div className="admin-stat-icon">♙</div>
                    <p>Total Customers</p>
                    <h2>{customers.length}</h2>
                </div>

                <div className="admin-stat-card">
                    <div className="admin-stat-icon">✓</div>
                    <p>Active Customers</p>
                    <h2>{activeCustomers.length}</h2>
                </div>

                <div className="admin-stat-card">
                    <div className="admin-stat-icon">⊘</div>
                    <p>Inactive Customers</p>
                    <h2>{inactiveCustomers.length}</h2>
                </div>

                <div className="admin-stat-card">
                    <div className="admin-stat-icon">₹</div>
                    <p>Total Money in Bank</p>
                    <h2 style={{ fontSize: '24px' }}>
                        {formattedTotalMoney}
                    </h2>
                </div>

            </div>

            <div className="admin-section-heading">
                <h3>Customer Management</h3>
            </div>

            <div className="admin-action-card">

                <div>
                    <h4>Manage Customers</h4>
                    <p>
                        View all customers, update their details,
                        change account types and manage account status.
                    </p>
                </div>

                <button
                    type="button"
                    className="admin-primary-button"
                    onClick={() => navigate('/admin/customers')}
                >
                    Manage Customers →
                </button>

            </div>

            {/* All Transactions Section */}
            <div className="admin-section-heading">
                <h3>All Transactions</h3>
                <span className="admin-transaction-count">
                    {allTransactions.length} Transactions
                </span>
            </div>

            <div className="admin-transactions-card">

                <div className="admin-transactions-heading">
                    <h4>Transaction History</h4>
                    <p>
                        View deposits and withdrawals made by all customers.
                    </p>
                </div>

                <div className="table-responsive">

                    <table className="table admin-transactions-table">

                        <thead>
                            <tr>
                                <th>Transaction ID</th>
                                <th>Customer Name</th>
                                <th>Account Number</th>
                                <th>Transaction Type</th>
                                <th>Amount</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>

                            {allTransactions.length > 0 ? (

                                allTransactions.map((transaction, index) => (

                                    <tr key={transaction.tid ?? index}>

                                        <td>
                                            {transaction.tid ?? 'N/A'}
                                        </td>

                                        <td>
                                            {transaction.customerName || 'N/A'}
                                        </td>

                                        <td>
                                            {transaction.accountNumber || 'N/A'}
                                        </td>

                                        <td>
                                            <span className={
                                                String(transaction.traType).toLowerCase() === 'deposit'
                                                    ? 'admin-transaction-type deposit'
                                                    : 'admin-transaction-type withdraw'
                                            }>
                                                {transaction.traType || 'N/A'}
                                            </span>
                                        </td>

                                        <td className="admin-transaction-amount">
                                            {formatAmount(transaction.traAmount)}
                                        </td>

                                        <td>
                                            {formatDate(transaction.traDate)}
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="6" className="admin-no-transactions">
                                        No transactions found.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            <div className="admin-search-card">

                <h4>Search Customer</h4>

                <p>
                    Find a customer using their account number.
                </p>

                <form
                    onSubmit={searchCustomer}
                    className="admin-search-form"
                >

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter account number"
                        value={accountNumber}
                        onChange={e => setAccountNumber(e.target.value)}
                    />

                    <button
                        type="submit"
                        className="admin-primary-button"
                        disabled={loading}
                    >
                        {loading ? 'Searching...' : 'Search'}
                    </button>

                </form>

                {error && (
                    <div className="alert alert-danger mt-3">
                        {error}
                    </div>
                )}

                {searchResult && (

                    <div className="admin-search-result">

                        <h5>Customer Details</h5>

                        <div className="admin-result-grid">

                            <div>
                                <span>Account Number</span>
                                <strong>{searchResult.accno}</strong>
                            </div>

                            <div>
                                <span>Customer Name</span>
                                <strong>{searchResult.name}</strong>
                            </div>

                            <div>
                                <span>Email</span>
                                <strong>{searchResult.email}</strong>
                            </div>

                            <div>
                                <span>Contact</span>
                                <strong>{searchResult.contact}</strong>
                            </div>

                            <div>
                                <span>Account Type</span>
                                <strong>{searchResult.accountType}</strong>
                            </div>

                            <div>
                                <span>Status</span>
                                <strong>
                                    {searchResult.status || 'ACTIVE'}
                                </strong>
                            </div>

                        </div>

                        <button
                            type="button"
                            className="admin-primary-button mt-3"
                            onClick={() => navigate('/admin/customers')}
                        >
                            Open Customer Management
                        </button>

                    </div>

                )}

            </div>

            <style>{`

                .admin-dashboard {
                    color: #101C35;
                }

                .admin-welcome {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 20px;
                    padding: 28px;
                    margin: 25px 0;
                    border-radius: 16px;
                    background: #101C35;
                    color: #FFFFFF;
                    border: 1px solid #C6A45C;
                }

                .admin-welcome-label {
                    color: #D7B56D;
                    font-size: 12px;
                    font-weight: 800;
                    letter-spacing: 1.5px;
                    margin-bottom: 10px;
                }

                .admin-welcome h2 {
                    font-size: 25px;
                    font-weight: 800;
                    margin-bottom: 8px;
                }

                .admin-welcome p {
                    color: #D5D9E2;
                    margin: 0;
                }

                .admin-logout-button {
                    background: #C6A45C;
                    color: #101C35;
                    border: none;
                    border-radius: 9px;
                    padding: 11px 22px;
                    font-weight: 800;
                    cursor: pointer;
                }

                .admin-section-heading {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin: 30px 0 16px;
                    gap: 12px;
                }

                .admin-section-heading h3 {
                    font-size: 20px;
                    font-weight: 800;
                    margin: 0;
                }

                .admin-refresh-button {
                    background: #F3EBD9;
                    color: #80652F;
                    border: 1px solid #C6A45C;
                    border-radius: 8px;
                    padding: 8px 15px;
                    font-weight: 700;
                    cursor: pointer;
                }

                .admin-stats-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 18px;
                }

                .admin-stat-card {
                    background: #FFFFFF;
                    border: 1px solid #E6D9BC;
                    border-radius: 14px;
                    padding: 23px;
                    box-shadow: 0 4px 15px rgba(16,28,53,.05);
                }

                .admin-stat-icon {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 43px;
                    height: 43px;
                    background: #F3EBD9;
                    color: #80652F;
                    border-radius: 10px;
                    font-size: 23px;
                    margin-bottom: 15px;
                }

                .admin-stat-card p {
                    color: #687386;
                    font-weight: 600;
                    margin-bottom: 7px;
                }

                .admin-stat-card h2 {
                    color: #101C35;
                    font-size: 30px;
                    font-weight: 800;
                    margin: 0;
                }

                .admin-action-card,
                .admin-search-card,
                .admin-transactions-card {
                    background: #FFFFFF;
                    border: 1px solid #E6D9BC;
                    border-radius: 14px;
                    padding: 24px;
                    margin-bottom: 20px;
                    box-shadow: 0 4px 15px rgba(16,28,53,.05);
                }

                .admin-action-card {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 20px;
                }

                .admin-action-card h4,
                .admin-search-card h4,
                .admin-transactions-heading h4 {
                    font-size: 18px;
                    font-weight: 800;
                    color: #101C35;
                    margin-bottom: 8px;
                }

                .admin-action-card p,
                .admin-search-card p,
                .admin-transactions-heading p {
                    color: #687386;
                    margin: 0;
                }

                .admin-primary-button {
                    background: #101C35;
                    color: #FFFFFF;
                    border: 1px solid #C6A45C;
                    border-radius: 9px;
                    padding: 11px 19px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: .2s ease;
                    white-space: nowrap;
                }

                .admin-primary-button:hover {
                    background: #C6A45C;
                    color: #101C35;
                }

                .admin-primary-button:disabled {
                    opacity: .6;
                    cursor: not-allowed;
                }

                .admin-transaction-count {
                    background: #F3EBD9;
                    color: #80652F;
                    border: 1px solid #C6A45C;
                    border-radius: 8px;
                    padding: 7px 12px;
                    font-size: 13px;
                    font-weight: 700;
                }

                .admin-transactions-heading {
                    margin-bottom: 20px;
                }

                .admin-transactions-table {
                    margin-bottom: 0;
                    min-width: 750px;
                    vertical-align: middle;
                }

                .admin-transactions-table thead th {
                    background: #101C35;
                    color: #FFFFFF;
                    padding: 14px;
                    white-space: nowrap;
                    font-size: 13px;
                }

                .admin-transactions-table tbody td {
                    padding: 14px;
                    color: #101C35;
                    border-color: #E6D9BC;
                    font-size: 14px;
                }

                .admin-transaction-type {
                    display: inline-block;
                    padding: 5px 10px;
                    border-radius: 6px;
                    font-size: 12px;
                    font-weight: 700;
                }

                .admin-transaction-type.deposit {
                    background: #E2F4E9;
                    color: #197044;
                }

                .admin-transaction-type.withdraw {
                    background: #FCE8E8;
                    color: #B42318;
                }

                .admin-transaction-amount {
                    font-weight: 800;
                }

                .admin-no-transactions {
                    text-align: center;
                    padding: 30px !important;
                    color: #687386 !important;
                }

                .admin-search-form {
                    display: flex;
                    gap: 12px;
                    margin-top: 18px;
                }

                .admin-search-form input {
                    min-height: 45px;
                }

                .admin-search-result {
                    margin-top: 22px;
                    padding: 20px;
                    background: #F5F2EA;
                    border: 1px solid #E6D9BC;
                    border-radius: 12px;
                }

                .admin-search-result h5 {
                    font-weight: 800;
                    margin-bottom: 18px;
                }

                .admin-result-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 18px;
                }

                .admin-result-grid div {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                    min-width: 0;
                }

                .admin-result-grid span {
                    color: #687386;
                    font-size: 13px;
                }

                .admin-result-grid strong {
                    color: #101C35;
                    overflow-wrap: anywhere;
                }

                [data-theme="dark"] .admin-dashboard {
                    color: #FFFFFF;
                }

                [data-theme="dark"] .admin-stat-card,
                [data-theme="dark"] .admin-action-card,
                [data-theme="dark"] .admin-search-card,
                [data-theme="dark"] .admin-transactions-card {
                    background: #151F32;
                    border-color: #55482F;
                }

                [data-theme="dark"] .admin-stat-card h2,
                [data-theme="dark"] .admin-action-card h4,
                [data-theme="dark"] .admin-search-card h4,
                [data-theme="dark"] .admin-transactions-heading h4 {
                    color: #FFFFFF;
                }

                [data-theme="dark"] .admin-stat-card p,
                [data-theme="dark"] .admin-action-card p,
                [data-theme="dark"] .admin-search-card p,
                [data-theme="dark"] .admin-transactions-heading p {
                    color: #B8C0CE;
                }

                [data-theme="dark"] .admin-search-result {
                    background: #202B3E;
                    border-color: #55482F;
                }

                [data-theme="dark"] .admin-result-grid strong {
                    color: #FFFFFF;
                }

                [data-theme="dark"] .admin-transactions-table tbody td {
                    background: #202B3E;
                    color: #FFFFFF;
                    border-color: #55482F;
                }

                [data-theme="dark"] .admin-no-transactions {
                    color: #B8C0CE !important;
                }

                @media (max-width: 768px) {

                    .admin-stats-grid {
                        grid-template-columns: 1fr;
                    }

                    .admin-welcome,
                    .admin-action-card {
                        align-items: flex-start;
                        flex-direction: column;
                    }

                    .admin-search-form {
                        flex-direction: column;
                    }

                    .admin-search-form button {
                        width: 100%;
                    }

                    .admin-result-grid {
                        grid-template-columns: 1fr;
                    }

                }

            `}</style>

        </div>

    )
}
