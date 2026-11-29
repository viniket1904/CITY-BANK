
import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import axios from 'axios'

import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

import {
    currentAccount,
    money,
    readAccounts,
    saveAccounts
} from '../data/demoData.js'

export default function Dashboard() {

    const loggedInAccount = currentAccount()

    const [account, setAccount] = useState(loggedInAccount)

    const [balance, setBalance] = useState(
        Number(loggedInAccount?.balance || 0)
    )

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {

        const fetchDashboardData = async () => {

            try {

                const profileResponse = await axios.get(
                    `http://localhost:8080/viewProfile/${loggedInAccount.accno}`
                )

                const accountData = profileResponse.data

                if (!accountData || !accountData.accno) {
                    setAccount(null)
                    return
                }

                const updatedAccount = {
                    ...accountData
                }

                delete updatedAccount.password

                const balanceResponse = await axios.get(
                    `http://localhost:8080/checkBalance/${accountData.accno}`
                )

                const updatedBalance = Number(balanceResponse.data || 0)

                updatedAccount.balance = updatedBalance

                setAccount(updatedAccount)
                setBalance(updatedBalance)

                const accounts = readAccounts()

                const index = accounts.findIndex(
                    a => String(a.accno) === String(updatedAccount.accno)
                )

                if (index !== -1) {
                    accounts[index] = updatedAccount
                } else {
                    accounts.push(updatedAccount)
                }

                saveAccounts(accounts)

            } catch (error) {

                console.log(error)

                setError(
                    'Unable to load the latest account information.'
                )

            } finally {

                setLoading(false)

            }

        }

        if (loggedInAccount?.accno) {
            fetchDashboardData()
        } else {
            setLoading(false)
        }

    }, [loggedInAccount?.accno])

    // Dashboard access page for customers who are not logged in

    if (!loggedInAccount) {

        return (

            <div className="container dashboard-wrap">

                <BackButton
                    to="/"
                    label="Back to Home"
                />

                <div className="dashboard-access">

                   <div className="access-icon">
    <svg
        viewBox="0 0 24 24"
        width="40"
        height="40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M3 9h18L12 3 3 9Z" />
        <path d="M4 10v9M8 10v9M16 10v9M20 10v9" />
        <path d="M2 21h20M3 19h18" />
    </svg>
</div>
                    <div className="eyebrow">
                        CUSTOMER BANKING
                    </div>

                    <h1>
                        Welcome to Your Dashboard
                    </h1>

                    <p className="access-description">
                        Your banking space is just one step away.
                        Please log in to securely access your account,
                        check your balance and manage your transactions.
                    </p>

                    <div className="access-features">

                        <div>
                            <i className="bi bi-person-circle"></i>
                            <span>Account Profile</span>
                        </div>

                        <div>
                            <i className="bi bi-wallet2"></i>
                            <span>Balance Overview</span>
                        </div>

                        <div>
                            <i className="bi bi-arrow-left-right"></i>
                            <span>Transactions</span>
                        </div>

                    </div>

                    <Link
                        to="/login"
                        className="access-login-btn"
                    >
                        Login to Dashboard
                        <span>→</span>
                    </Link>

                    <p className="access-register">
                        Don't have an account?
                        {' '}
                        <Link to="/register">
                            Create an account
                        </Link>
                    </p>

                    <div className="access-security">
                        <i className="bi bi-shield-check"></i>
                        Your banking information is protected.
                    </div>

                </div>

                <style>{`

                    .dashboard-access {
                        max-width: 720px;
                        margin: 20px auto 60px;
                        padding: 55px 35px;
                        text-align: center;
                        background: var(--card, #ffffff);
                        border: 1px solid rgba(198, 164, 92, 0.35);
                        border-radius: 20px;
                        box-shadow: 0 12px 35px rgba(16, 28, 53, 0.08);
                    }

                    .access-icon {
                        width: 78px;
                        height: 78px;
                        margin: 0 auto 22px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        border-radius: 22px;
                        background: #101C35;
                        color: #C6A45C;
                        font-size: 34px;
                    }

                    .access-icon i {
                        line-height: 1;
                    }

                    .dashboard-access .eyebrow {
                        color: #A88743;
                        font-size: 12px;
                        font-weight: 800;
                        letter-spacing: 2px;
                        margin-bottom: 12px;
                    }

                    .dashboard-access h1 {
                        color: var(--ink, #182238);
                        font-size: clamp(25px, 4vw, 35px);
                        font-weight: 800;
                        margin-bottom: 15px;
                    }

                    .access-description {
                        max-width: 540px;
                        margin: 0 auto;
                        color: var(--muted, #69758a);
                        font-size: 15px;
                        line-height: 1.8;
                    }

                    .access-features {
                        display: flex;
                        justify-content: center;
                        flex-wrap: wrap;
                        gap: 12px;
                        margin: 30px 0;
                    }

                    .access-features div {
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        padding: 12px 15px;
                        border-radius: 10px;
                        background: var(--page-bg, #F5F2EA);
                        color: var(--ink, #182238);
                        font-size: 13px;
                        font-weight: 600;
                    }

                    .access-features i {
                        color: #A88743;
                        font-size: 17px;
                    }

                    .access-login-btn {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 15px;
                        min-width: 230px;
                        padding: 14px 24px;
                        border: 1px solid #C6A45C;
                        border-radius: 10px;
                        background: #101C35;
                        color: #FFFFFF;
                        font-size: 15px;
                        font-weight: 700;
                        text-decoration: none;
                        transition: all .25s ease;
                    }

                    .access-login-btn:hover {
                        background: #C6A45C;
                        color: #101C35;
                        transform: translateY(-2px);
                        box-shadow: 0 7px 16px rgba(198, 164, 92, 0.25);
                    }

                    .access-register {
                        margin-top: 22px;
                        color: var(--muted, #69758a);
                        font-size: 14px;
                    }

                    .access-register a {
                        color: #A88743;
                        font-weight: 700;
                        text-decoration: none;
                    }

                    .access-register a:hover {
                        text-decoration: underline;
                    }

                    .access-security {
                        margin-top: 30px;
                        padding-top: 20px;
                        border-top: 1px solid var(--border, #e5e7eb);
                        color: var(--muted, #69758a);
                        font-size: 12px;
                    }

                    .access-security i {
                        color: #A88743;
                        margin-right: 6px;
                    }

                    [data-theme="dark"] .dashboard-access {
                        border-color: #665536;
                    }

                    [data-theme="dark"] .access-icon {
                        background: #0B1220;
                    }

                    [data-theme="dark"] .access-features div {
                        background: #202C40;
                    }

                    [data-theme="dark"] .access-login-btn {
                        background: #C6A45C;
                        color: #101C35;
                    }

                    [data-theme="dark"] .access-login-btn:hover {
                        background: #E3CB96;
                    }

                    @media (max-width: 576px) {

                        .dashboard-access {
                            padding: 35px 18px;
                        }

                        .access-features {
                            flex-direction: column;
                        }

                        .access-features div {
                            justify-content: center;
                        }

                    }

                `}</style>

            </div>

        )
    }

    // Redirect if account is inactive or not found

    if (!loading && !account) {
        return <Navigate to="/login" replace />
    }

    const actions = [
        [
            '◉',
            'My profile',
            'View and manage your details',
            '/profile'
        ],
        [
            '₹',
            'Check balance',
            'See your available balance',
            '/balance'
        ],
        [
            '＋',
            'Deposit money',
            'Add funds to your account',
            '/deposit'
        ],
        [
            '↗',
            'Withdraw money',
            'Access your funds',
            '/withdraw'
        ],
        [
            '▤',
            'Transactions',
            'Review your recent activity',
            '/transactions'
        ]
    ]

    if (loading) {

        return (

            <div className="container dashboard-wrap">

                <p className="text-center py-5">
                    Loading your dashboard...
                </p>

            </div>

        )
    }

    return (

        <div className="container dashboard-wrap">

            <BackButton
                to="/"
                label="Back to Home"
            />

            <PageHeader
                eyebrow="CUSTOMER DASHBOARD"
                title={`Hello, ${account.name?.split(' ')[0] || account.username}`}
                subtitle="Here's a quick look at your banking space."
            />

            {error && (
                <div className="alert alert-warning">
                    {error}
                </div>
            )}

            {/* ACCOUNT BALANCE */}

            <div className="balance-overview">

                <div>

                    <div className="text-white-50 small">
                        TOTAL AVAILABLE BALANCE
                    </div>

                    <div className="big-balance">
                        {money(balance)}
                    </div>

                    <div className="text-white-50 small mt-2">
                        Account ending in {String(account.accno).slice(-4)}
                    </div>

                </div>

                <div className="balance-mark">
                    ₹
                </div>

            </div>

            {/* ACCOUNT STATUS */}

            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 my-4">

                <div className="section-label mb-0">
                    Your banking services
                </div>

                <span className={`badge ${
                    account.status === 'ACTIVE'
                        ? 'bg-success'
                        : 'bg-danger'
                }`}>
                    Account {account.status || 'UNKNOWN'}
                </span>

            </div>

            {/* BANKING SERVICES */}

            <div className="row g-3">

                {actions.map(x => (

                    <div className="col-sm-6 col-lg-4" key={x[1]}>

                        <Link to={x[3]} className="service-card">

                            <span className="service-icon">
                                {x[0]}
                            </span>

                            <h5>{x[1]}</h5>

                            <p>{x[2]}</p>

                            <span className="service-arrow">
                                Explore →
                            </span>

                        </Link>

                    </div>

                ))}

            </div>

        </div>

    )

}
