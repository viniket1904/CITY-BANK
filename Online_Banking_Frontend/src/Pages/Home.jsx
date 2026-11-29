
import { Link } from 'react-router-dom'

export default function Home() {

    return (

        <div className="container home-wrap">

            {/* Hero Section */}

            <section className="hero-panel">

                <div className="hero-copy">

                    <div className="eyebrow text-white-50">
                        BANKING MADE SIMPLE
                    </div>

                    <h1>
                        Your money.
                        <br />
                        <span>Your pace.</span>
                    </h1>

                    <p>
                        Everyday banking with a clearer view of your money.
                        Manage your account, move funds and keep track of every transaction.
                    </p>

                    <div className="d-flex flex-wrap gap-3">

                        <Link
                            to="/register"
                            className="btn btn-light btn-lg px-4"
                        >
                            Open an account <span>→</span>
                        </Link>

                        <Link
                            to="/login"
                            className="btn btn-outline-light btn-lg px-4"
                        >
                            Customer login
                        </Link>

                    </div>

                    <div className="hero-note">
                        <span className="status-dot"></span>
                        A clean, convenient banking experience
                    </div>

                </div>

                <div className="hero-art">

                    <div className="orbit orbit-one"></div>
                    <div className="orbit orbit-two"></div>

                    <div className="hero-card">

                        <div className="d-flex justify-content-between">
                            <span className="mini-brand">CITY BANK</span>
                            <span>◈</span>
                        </div>

                        <div className="chip"></div>

                        <div className="card-number">
                            •••• &nbsp; •••• &nbsp; •••• &nbsp; 6789
                        </div>

                        <div className="d-flex justify-content-between align-items-end">

                            <div>
                                <small>ACCOUNT HOLDER</small>
                                <div>YOUR NAME</div>
                            </div>

                            <strong>VISA</strong>

                        </div>

                    </div>

                    <div className="float-pill">
                        ↗ &nbsp; Transfers made easy
                    </div>

                </div>

            </section>

            {/* Features Section */}

            <section className="feature-section">

                <div className="section-intro">

                    <div className="eyebrow">
                        BANKING TOOLS
                    </div>

                    <h2>
                        Everything you need,
                        <br />
                        all in one place.
                    </h2>

                </div>

                <div className="row g-4">

                    {[
                        [
                            '◉',
                            'Account overview',
                            'View your profile and account information.'
                        ],
                        [
                            '↗',
                            'Move money',
                            'Make deposits and withdrawals with ease.'
                        ],
                        [
                            '▤',
                            'Transaction history',
                            'Keep an eye on your account activity.'
                        ]
                    ].map(x => (

                        <div className="col-md-4" key={x[1]}>

                            <div className="feature-card">

                                <div className="feature-icon">
                                    {x[0]}
                                </div>

                                <h5>{x[1]}</h5>

                                <p>{x[2]}</p>

                            </div>

                        </div>

                    ))}

                </div>

            </section>

            {/* Call To Action Section */}

            <section className="cta-panel">

                <div>

                    <div className="eyebrow">
                        GET STARTED
                    </div>

                    <h2>Ready to take control?</h2>

                    <p>
                        Create your demo account and explore the banking dashboard.
                    </p>

                </div>

                <Link
                    to="/register"
                    className="btn btn-primary btn-lg"
                >
                    Create account →
                </Link>

            </section>

        </div>

    )
}
