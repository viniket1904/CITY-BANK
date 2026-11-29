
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

    const [totalCustomers, setTotalCustomers] = useState(null)

    // FETCH TOTAL CUSTOMERS FOR PUBLIC DASHBOARD

    useEffect(() => {

        if (loggedInAccount?.accno) return

        const fetchTotalCustomers = async () => {

            try {

                const response = await axios.get(
                    'http://localhost:8080/allCustomers'
                )

                setTotalCustomers(
                    Array.isArray(response.data)
                        ? response.data.length
                        : 0
                )

            } catch (error) {

                console.log(error)

            }

        }

        fetchTotalCustomers()

    }, [loggedInAccount?.accno])


    // FETCH CUSTOMER DASHBOARD DATA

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


    // PUBLIC DASHBOARD

    if (!loggedInAccount) {

        return (

            <div className="container dashboard-wrap">

                <BackButton
                    to="/"
                    label="Back to Home"
                />

                <div className="public-dashboard">

                    {/* HERO SECTION */}

                    <section className="public-hero">

                        <div className="public-hero-content">

                            <div className="public-hero-tag">
                                <i className="bi bi-bank"></i>
                                WELCOME TO CITY BANK
                            </div>

                            <h1>
                                Your Banking,
                                <span> Made Simple.</span>
                            </h1>

                            <p>
                                Experience convenient and reliable banking
                                with CITY BANK. Manage your money, access
                                essential services and stay connected with
                                your finances.
                            </p>

                            <div className="public-buttons">

                                <Link
                                    to="/login"
                                    className="public-login-btn"
                                >
                                    Customer Login
                                    <i className="bi bi-arrow-right"></i>
                                </Link>

                                <Link
                                    to="/register"
                                    className="public-register-btn"
                                >
                                    Open an Account
                                </Link>

                            </div>

                        </div>

                        <div className="public-hero-visual">

                            <div className="hero-visual-circle">

                                <div className="hero-visual-icon">
                                    <i className="bi bi-bank2"></i>
                                </div>

                                <div className="hero-visual-caption">
                                    <span>YOUR FINANCES</span>
                                    <strong>In Good Hands</strong>
                                </div>

                                <div className="hero-decoration hero-decoration-one"></div>
                                <div className="hero-decoration hero-decoration-two"></div>

                            </div>

                        </div>

                    </section>


                    {/* BANK STATISTICS */}

                    <section className="public-stats-section">

                        <div className="public-stats-card">

                            <div className="public-stats-icon">
                                <i className="bi bi-people-fill"></i>
                            </div>

                            <div className="public-stats-content">

                                <div className="public-stats-number">

                                    {totalCustomers === null
                                        ? '...'
                                        : totalCustomers.toLocaleString('en-IN')
                                    }

                                </div>

                                <div className="public-stats-label">
                                    Total Registered Customers
                                </div>

                            </div>

                            <div className="public-stats-note">
                                <i className="bi bi-graph-up-arrow"></i>
                                Growing with trust
                            </div>

                        </div>

                    </section>


                    {/* BANKING SERVICES */}

                    <section className="public-services-section">

                        <div className="public-section-heading">

                            <div className="eyebrow">
                                WHAT WE OFFER
                            </div>

                            <h2>
                                Banking Services
                            </h2>

                            <p>
                                Simple banking solutions for your everyday needs.
                            </p>

                        </div>


                        <div className="public-services-grid">

                            <div className="public-service-card">

                                <div className="public-service-icon">
                                    <i className="bi bi-wallet2"></i>
                                </div>

                                <h4>Savings Account</h4>

                                <p>
                                    Manage your savings and keep your money
                                    organized with convenient banking.
                                </p>

                                <div className="service-card-footer">
                                    <span>Explore banking</span>
                                    <i className="bi bi-arrow-up-right"></i>
                                </div>

                            </div>


                            <div className="public-service-card">

                                <div className="public-service-icon">
                                    <i className="bi bi-building"></i>
                                </div>

                                <h4>Current Account</h4>

                                <p>
                                    Banking services designed for everyday
                                    business and financial needs.
                                </p>

                                <div className="service-card-footer">
                                    <span>Explore banking</span>
                                    <i className="bi bi-arrow-up-right"></i>
                                </div>

                            </div>


                            <div className="public-service-card">

                                <div className="public-service-icon">
                                    <i className="bi bi-arrow-left-right"></i>
                                </div>

                                <h4>Money Transfers</h4>

                                <p>
                                    Access convenient money transfer services
                                    through your bank account.
                                </p>

                                <div className="service-card-footer">
                                    <span>Explore banking</span>
                                    <i className="bi bi-arrow-up-right"></i>
                                </div>

                            </div>


                            <div className="public-service-card">

                                <div className="public-service-icon">
                                    <i className="bi bi-shield-check"></i>
                                </div>

                                <h4>Secure Banking</h4>

                                <p>
                                    Access your personal banking information
                                    through your account login.
                                </p>

                                <div className="service-card-footer">
                                    <span>Explore banking</span>
                                    <i className="bi bi-arrow-up-right"></i>
                                </div>

                            </div>

                        </div>

                    </section>


                    {/* GET STARTED */}

                    <section className="public-bottom-card">

                        <div className="public-bottom-content">

                            <div className="bottom-eyebrow">
                                START BANKING WITH US
                            </div>

                            <h3>
                                Ready to get started?
                            </h3>

                            <p>
                                Open your CITY BANK account today and
                                experience convenient everyday banking.
                            </p>

                        </div>

                        <Link
                            to="/register"
                            className="public-bottom-btn"
                        >
                            Get Started
                            <i className="bi bi-arrow-right"></i>
                        </Link>

                    </section>

                </div>


                {/* PUBLIC DASHBOARD STYLING */}

                <style>{`

                    .public-dashboard {
                        padding: 15px 0 50px;
                        color: #101C35;
                    }


                    /* HERO SECTION */

                    .public-hero {
                        display: grid;
                        grid-template-columns: 1.3fr .7fr;
                        align-items: center;
                        gap: 35px;
                        min-height: 350px;
                        padding: 48px 55px;
                        margin: 15px 0 25px;
                        background: #FFFFFF;
                        border: 1px solid #E6D9BC;
                        border-radius: 18px;
                        box-shadow: 0 8px 25px rgba(16,28,53,.05);
                        overflow: hidden;
                    }

                    .public-hero-content {
                        max-width: 620px;
                    }

                    .public-hero-tag {
                        display: inline-flex;
                        align-items: center;
                        gap: 9px;
                        padding: 8px 13px;
                        margin-bottom: 22px;
                        background: #F6F0E4;
                        color: #927238;
                        border-radius: 6px;
                        font-size: 11px;
                        font-weight: 800;
                        letter-spacing: 1.5px;
                    }

                    .public-hero-tag i {
                        font-size: 15px;
                    }

                    .public-hero h1 {
                        color: #101C35;
                        font-size: clamp(30px, 4vw, 45px);
                        font-weight: 800;
                        line-height: 1.2;
                        margin-bottom: 17px;
                        letter-spacing: -1.3px;
                    }

                    .public-hero h1 span {
                        color: #A88743;
                    }

                    .public-hero-content > p {
                        max-width: 550px;
                        color: #687386;
                        line-height: 1.8;
                        font-size: 14px;
                        margin-bottom: 25px;
                    }


                    /* HERO BUTTONS */

                    .public-buttons {
                        display: flex;
                        flex-wrap: wrap;
                        gap: 12px;
                    }

                    .public-login-btn,
                    .public-register-btn {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 12px;
                        padding: 13px 21px;
                        border-radius: 8px;
                        font-size: 13px;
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
                        border: 1px solid #D8C69E;
                    }

                    .public-register-btn:hover {
                        background: #E9D9B5;
                        color: #101C35;
                        transform: translateY(-2px);
                    }


                    /* HERO VISUAL */

                    .public-hero-visual {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        min-height: 245px;
                    }

                    .hero-visual-circle {
                        position: relative;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        width: 225px;
                        height: 225px;
                        background: #101C35;
                        border: 8px solid #F3EBD9;
                        border-radius: 50%;
                        box-shadow: 0 0 0 1px #C6A45C;
                    }

                    .hero-visual-icon {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 83px;
                        height: 83px;
                        background: #C6A45C;
                        color: #101C35;
                        border-radius: 22px;
                        font-size: 43px;
                        margin-bottom: 15px;
                    }

                    .hero-visual-caption {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        gap: 4px;
                    }

                    .hero-visual-caption span {
                        color: #D5D9E2;
                        font-size: 9px;
                        font-weight: 700;
                        letter-spacing: 2px;
                    }

                    .hero-visual-caption strong {
                        color: #FFFFFF;
                        font-size: 16px;
                        font-weight: 800;
                    }

                    .hero-decoration {
                        position: absolute;
                        border: 1px solid rgba(198,164,92,.5);
                        border-radius: 50%;
                    }

                    .hero-decoration-one {
                        width: 255px;
                        height: 255px;
                    }

                    .hero-decoration-two {
                        width: 285px;
                        height: 285px;
                    }


                    /* STATISTICS */

                    .public-stats-section {
                        margin: 25px 0 55px;
                    }

                    .public-stats-card {
                        display: flex;
                        align-items: center;
                        gap: 20px;
                        max-width: 100%;
                        padding: 22px 27px;
                        background: #FFFFFF;
                        border: 1px solid #E6D9BC;
                        border-radius: 13px;
                        box-shadow: 0 4px 16px rgba(16,28,53,.04);
                    }

                    .public-stats-icon {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 58px;
                        height: 58px;
                        flex-shrink: 0;
                        background: #F3EBD9;
                        color: #80652F;
                        border-radius: 12px;
                        font-size: 25px;
                    }

                    .public-stats-content {
                        flex: 1;
                    }

                    .public-stats-number {
                        color: #101C35;
                        font-size: 29px;
                        font-weight: 800;
                        line-height: 1.2;
                    }

                    .public-stats-label {
                        color: #687386;
                        font-size: 13px;
                        font-weight: 600;
                        margin-top: 4px;
                    }

                    .public-stats-note {
                        display: flex;
                        align-items: center;
                        gap: 7px;
                        color: #80652F;
                        font-size: 12px;
                        font-weight: 700;
                        padding: 9px 13px;
                        background: #F8F4EB;
                        border-radius: 7px;
                    }


                    /* SERVICES SECTION */

                    .public-services-section {
                        margin-bottom: 50px;
                    }

                    .public-section-heading {
                        text-align: center;
                        margin-bottom: 28px;
                    }

                    .public-dashboard .eyebrow {
                        color: #A88743;
                        font-size: 11px;
                        font-weight: 800;
                        letter-spacing: 2px;
                        margin-bottom: 10px;
                    }

                    .public-section-heading h2 {
                        color: #101C35;
                        font-size: 27px;
                        font-weight: 800;
                        margin-bottom: 9px;
                    }

                    .public-section-heading p {
                        color: #687386;
                        font-size: 14px;
                        margin: 0;
                    }

                    .public-services-grid {
                        display: grid;
                        grid-template-columns: repeat(4, minmax(0, 1fr));
                        gap: 17px;
                    }

                    .public-service-card {
                        display: flex;
                        flex-direction: column;
                        min-height: 245px;
                        padding: 22px;
                        background: #FFFFFF;
                        border: 1px solid #E6D9BC;
                        border-radius: 13px;
                        box-shadow: 0 4px 15px rgba(16,28,53,.035);
                        transition: .25s ease;
                    }

                    .public-service-card:hover {
                        transform: translateY(-5px);
                        border-color: #C6A45C;
                        box-shadow: 0 10px 24px rgba(16,28,53,.09);
                    }

                    .public-service-icon {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        width: 48px;
                        height: 48px;
                        background: #F3EBD9;
                        color: #80652F;
                        border-radius: 11px;
                        font-size: 22px;
                        margin-bottom: 19px;
                    }

                    .public-service-card h4 {
                        color: #101C35;
                        font-size: 15px;
                        font-weight: 800;
                        margin-bottom: 10px;
                    }

                    .public-service-card p {
                        color: #687386;
                        font-size: 12px;
                        line-height: 1.8;
                        margin: 0 0 18px;
                        flex: 1;
                    }

                    .service-card-footer {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        padding-top: 13px;
                        border-top: 1px solid #EEE7D9;
                        color: #927238;
                        font-size: 11px;
                        font-weight: 700;
                    }

                    .service-card-footer i {
                        font-size: 15px;
                    }


                    /* BOTTOM SECTION */

                    .public-bottom-card {
                        display: flex;
                        align-items: center;
                        justify-content: space-between;
                        gap: 25px;
                        padding: 30px 35px;
                        background: #101C35;
                        color: #FFFFFF;
                        border: 1px solid #C6A45C;
                        border-radius: 14px;
                    }

                    .bottom-eyebrow {
                        color: #D7B56D;
                        font-size: 10px;
                        font-weight: 800;
                        letter-spacing: 1.8px;
                        margin-bottom: 9px;
                    }

                    .public-bottom-content h3 {
                        color: #FFFFFF;
                        font-size: 22px;
                        font-weight: 800;
                        margin-bottom: 8px;
                    }

                    .public-bottom-content p {
                        color: #D5D9E2;
                        font-size: 13px;
                        line-height: 1.7;
                        margin: 0;
                    }

                    .public-bottom-btn {
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 12px;
                        flex-shrink: 0;
                        padding: 13px 22px;
                        background: #C6A45C;
                        color: #101C35;
                        border-radius: 8px;
                        text-decoration: none;
                        font-size: 13px;
                        font-weight: 800;
                        transition: .2s ease;
                    }

                    .public-bottom-btn:hover {
                        background: #E3C987;
                        color: #101C35;
                        transform: translateY(-2px);
                    }


                    /* DARK THEME */

                    [data-theme="dark"] .public-hero,
                    [data-theme="dark"] .public-stats-card,
                    [data-theme="dark"] .public-service-card {
                        background: #151F32;
                        border-color: #55482F;
                    }

                    [data-theme="dark"] .public-hero h1,
                    [data-theme="dark"] .public-section-heading h2,
                    [data-theme="dark"] .public-service-card h4,
                    [data-theme="dark"] .public-stats-number {
                        color: #FFFFFF;
                    }

                    [data-theme="dark"] .public-hero-content > p,
                    [data-theme="dark"] .public-section-heading p,
                    [data-theme="dark"] .public-service-card p,
                    [data-theme="dark"] .public-stats-label {
                        color: #B8C0CE;
                    }

                    [data-theme="dark"] .public-hero-tag,
                    [data-theme="dark"] .public-service-icon,
                    [data-theme="dark"] .public-stats-icon {
                        background: #263247;
                        color: #D7B56D;
                    }

                    [data-theme="dark"] .public-register-btn {
                        background: #263247;
                        color: #D7B56D;
                        border-color: #55482F;
                    }

                    [data-theme="dark"] .public-stats-note {
                        background: #263247;
                        color: #D7B56D;
                    }

                    [data-theme="dark"] .service-card-footer {
                        border-color: #354056;
                        color: #D7B56D;
                    }


                    /* RESPONSIVE DESIGN */

                    @media (max-width: 992px) {

                        .public-hero {
                            grid-template-columns: 1fr .7fr;
                            padding: 40px 30px;
                        }

                        .public-services-grid {
                            grid-template-columns: repeat(2, 1fr);
                        }

                    }

                    @media (max-width: 650px) {

                        .public-hero {
                            grid-template-columns: 1fr;
                            text-align: center;
                            padding: 35px 20px;
                        }

                        .public-hero-content {
                            margin: 0 auto;
                        }

                        .public-hero-tag {
                            justify-content: center;
                        }

                        .public-buttons {
                            justify-content: center;
                        }

                        .public-hero-visual {
                            min-height: 230px;
                        }

                        .public-stats-card {
                            padding: 18px;
                            gap: 13px;
                        }

                        .public-stats-note {
                            display: none;
                        }

                        .public-services-grid {
                            grid-template-columns: 1fr;
                        }

                        .public-service-card {
                            min-height: 215px;
                        }

                        .public-bottom-card {
                            align-items: flex-start;
                            flex-direction: column;
                            padding: 25px;
                        }

                        .public-bottom-btn {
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


    // CUSTOMER DASHBOARD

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
