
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

    // PUBLIC DASHBOARD FOR CUSTOMERS WHO ARE NOT LOGGED IN

    if (!loggedInAccount) {

        return (

            <div className="container dashboard-wrap">

                <BackButton
                    to="/"
                    label="Back to Home"
                />

                <div className="public-dashboard">

                    <div className="public-hero">

                        <div className="public-bank-icon">
                            <i className="bi bi-bank"></i>
                        </div>

                        <div className="eyebrow">
                            WELCOME TO CITY BANK
                        </div>

                        <h1>
                            Your Banking, Made Simple.
                        </h1>

                        <p>
                            Experience convenient banking with CITY BANK.
                            Manage your money, access banking services
                            and stay connected with your finances.
                        </p>

                        <div className="public-buttons">

                            <Link
                                to="/login"
                                className="public-login-btn"
                            >
                                Customer Login →
                            </Link>

                            <Link
                                to="/register"
                                className="public-register-btn"
                            >
                                Open an Account
                            </Link>

                        </div>

                    </div>

                    <div className="public-services-section">

                        <div className="eyebrow">
                            WHAT WE OFFER
                        </div>

                        <h2>Explore Our Banking Services</h2>

                        <p className="public-section-description">
                            Everything you need for your everyday banking.
                        </p>

                        <div className="public-services-grid">

                            <div className="public-service-card">

                                <div className="public-service-icon">
                                    <i className="bi bi-wallet2"></i>
                                </div>

                                <h4>Savings Account</h4>

                                <p>
                                    Manage your savings and keep your
                                    money organized.
                                </p>

                            </div>

                            <div className="public-service-card">

                                <div className="public-service-icon">
                                    <i className="bi bi-building"></i>
                                </div>

                                <h4>Current Account</h4>

                                <p>
                                    Banking services designed for
                                    everyday business needs.
                                </p>

                            </div>

                            <div className="public-service-card">

                                <div className="public-service-icon">
                                    <i className="bi bi-arrow-left-right"></i>
                                </div>

                                <h4>Money Transfers</h4>

                                <p>
                                    Access convenient money transfer
                                    services through your account.
                                </p>

                            </div>

                            <div className="public-service-card">

                                <div className="public-service-icon">
                                    <i className="bi bi-shield-check"></i>
                                </div>

                                <h4>Secure Banking</h4>

                                <p>
                                    Access your personal banking
                                    information through secure login.
                                </p>

                            </div>

                        </div>

                    </div>

                    <div className="public-bottom-card">

                        <div>
                            <h3>Ready to get started?</h3>

                            <p>
                                Create your CITY BANK account or log in
                                to access your banking services.
                            </p>
                        </div>

                        <Link
                            to="/register"
                            className="public-login-btn"
                        >
                            Get Started →
                        </Link>

                    </div>

                </div>

                <style>{`

                    .public-dashboard {
                        padding: 15px 0 45px;
                    }

                    .public-hero {
                        text-align: center;
                        padding: 55px 25px;
                        margin: 15px 0 35px;
                        background: #FFFFFF;
                        border: 1px solid #E6D9BC;
                        border-radius: 18px;
                        box-shadow: 0 8px 25px rgba(16,28,53,.05);
                    }

                    .public-bank-icon {
                        width: 75px;
                        height: 75px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin: 0 auto 22px;
                        background: #101C35;
                        color: #C6A45C;
                        border-radius: 20px;
                        font-size: 34px;
                    }

                    .public-dashboard .eyebrow {
                        color: #A88743;
                        font-size: 12px;
                        font-weight: 800;
                        letter-spacing: 2px;
                        margin-bottom: 12px;
                    }

                    .public-hero h1 {
                        color: #101C35;
                        font-size: clamp(28px, 4vw, 42px);
                        font-weight: 800;
                        margin-bottom: 15px;
                    }

                    .public-hero > p {
                        max-width: 620px;
                        margin: 0 auto;
                        color: #687386;
                        line-height: 1.8;
                        font-size: 15px;
                    }

                    .public-buttons {
                        display: flex;
                        justify-content: center;
                        flex-wrap: wrap;
                        gap: 13px;
                        margin-top: 28px;
                    }

                    .public-login-btn,
                    .public-register-btn {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        padding: 13px 23px;
                        border-radius: 9px;
                        font-weight: 700;
                        text-decoration: none;
                        transition: .2s ease;
                    }

                    .public-login-btn {
                        background: #101C35;
                        color: #FFFFFF;
                        border: 1px solid #C6A45C;
                    }

                    .public-login-btn:hover {
                        background: #C6A45C;
                        color: #101C35;
                        transform: translateY(-2px);
                    }

                    .public-register-btn {
                        background: #F3EBD9;
                        color: #80652F;
                        border: 1px solid #C6A45C;
                    }

                    .public-register-btn:hover {
                        background: #E9D9B5;
                        color: #101C35;
                    }

                    .public-services-section {
                        text-align: center;
                        margin-bottom: 35px;
                    }

                    .public-services-section h2 {
                        color: #101C35;
                        font-size: 25px;
                        font-weight: 800;
                        margin-bottom: 8px;
                    }

                    .public-section-description {
                        color: #687386;
                        margin-bottom: 25px;
                    }

                    .public-services-grid {
                        display: grid;
                        grid-template-columns: repeat(4, 1fr);
                        gap: 18px;
                        text-align: left;
                    }

                    .public-service-card {
                        padding: 23px;
                        background: #FFFFFF;
                        border: 1px solid #E6D9BC;
                        border-radius: 14px;
                        box-shadow: 0 4px 15px rgba(16,28,53,.04);
                        transition: .2s ease;
                    }

                    .public-service-card:hover {
                        transform: translateY(-4px);
                        box-shadow: 0 8px 20px rgba(16,28,53,.09);
                    }

                    .public-service-icon {
                        width: 45px;
                        height: 45px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        background: #F3EBD9;
                        color: #80652F;
                        border-radius: 11px;
                        font-size: 22px;
                        margin-bottom: 17px;
                    }

                    .public-service-card h4 {
                        color: #101C35;
                        font-size: 16px;
                        font-weight: 800;
                        margin-bottom: 9px;
                    }

                    .public-service-card p {
                        color: #687386;
                        font-size: 13px;
                        line-height: 1.7;
                        margin: 0;
                    }

                    .public-bottom-card {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 20px;
                        padding: 25px;
                        background: #101C35;
                        color: #FFFFFF;
                        border: 1px solid #C6A45C;
                        border-radius: 14px;
                    }

                    .public-bottom-card h3 {
                        font-size: 20px;
                        font-weight: 800;
                        margin-bottom: 7px;
                    }

                    .public-bottom-card p {
                        color: #D5D9E2;
                        margin: 0;
                        font-size: 14px;
                    }

                    [data-theme="dark"] .public-hero,
                    [data-theme="dark"] .public-service-card {
                        background: #151F32;
                        border-color: #55482F;
                    }

                    [data-theme="dark"] .public-hero h1,
                    [data-theme="dark"] .public-services-section h2,
                    [data-theme="dark"] .public-service-card h4 {
                        color: #FFFFFF;
                    }

                    [data-theme="dark"] .public-hero > p,
                    [data-theme="dark"] .public-section-description,
                    [data-theme="dark"] .public-service-card p {
                        color: #B8C0CE;
                    }

                    [data-theme="dark"] .public-service-icon {
                        background: #263247;
                        color: #D7B56D;
                    }

                    [data-theme="dark"] .public-login-btn {
                        background: #C6A45C;
                        color: #101C35;
                    }

                    @media (max-width: 992px) {

                        .public-services-grid {
                            grid-template-columns: repeat(2, 1fr);
                        }

                    }

                    @media (max-width: 576px) {

                        .public-hero {
                            padding: 35px 18px;
                        }

                        .public-services-grid {
                            grid-template-columns: 1fr;
                        }

                        .public-bottom-card {
                            align-items: flex-start;
                            flex-direction: column;
                        }

                        .public-buttons {
                            flex-direction: column;
                        }

                        .public-buttons a {
                            width: 100%;
                        }

                    }

                `}</style>

            </div>

        )
    }

    // REDIRECT IF ACCOUNT IS INACTIVE OR NOT FOUND

    if (!loading && !account) {
        return <Navigate to="/login" replace />
    }

    const actions = [
        [
            'bi-person-circle',
            'My profile',
            'View and manage your details',
            '/profile'
        ],
        [
            'bi-wallet2',
            'Check balance',
            'See your available balance',
            '/balance'
        ],
        [
            'bi-plus-circle',
            'Deposit money',
            'Add funds to your account',
            '/deposit'
        ],
        [
            'bi-cash-stack',
            'Withdraw money',
            'Access your funds',
            '/withdraw'
        ],
        [
            'bi-receipt',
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
                    <i className="bi bi-bank"></i>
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
                                <i className={`bi ${x[0]}`}></i>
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
