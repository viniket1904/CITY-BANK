
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import axios from 'axios'

import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

import {
    currentAccount,
    money
} from '../data/demoData.js'

export default function Transactions() {

    const a = currentAccount()

    const [list, setList] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {

        if (!a) {
            setLoading(false)
            return
        }

        const getTransactions = async () => {

            try {

                const response = await axios.get(
                    `http://localhost:8080/transactions/${a.accno}`
                )

                const transactions = response.data || []

                // SHOW LATEST TRANSACTIONS FIRST

                const latestTransactions = [...transactions].reverse()

                setList(latestTransactions)

            } catch (error) {

                console.log(error)

                setError('Unable to load transaction history.')

            } finally {

                setLoading(false)

            }

        }

        getTransactions()

    }, [a?.accno])

    if (!a) {
        return <Navigate to="/login" replace />
    }

    if (loading) {

        return (

            <div className="container dashboard-wrap">

                <BackButton
                    to="/dashboard"
                    label="Back to Dashboard"
                />

                <p className="text-center">
                    Loading transactions...
                </p>

            </div>

        )
    }

    return (

        <div className="container dashboard-wrap">

            <BackButton
                to="/dashboard"
                label="Back to Dashboard"
            />

            <PageHeader
                title="Transaction history"
                subtitle="A record of deposits and withdrawals on your account."
            />

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            <div className="table-card">

                <div className="table-responsive">

                    <table className="table align-middle mb-0">

                        <thead>

                            <tr>
                                <th>Transaction</th>
                                <th>Date & time</th>
                                <th>Amount</th>
                                <th>Status</th>
                            </tr>

                        </thead>

                        <tbody>

                            {list.length ? (

                                list.map(t => (

                                    <tr key={t.tid}>

                                        <td>

                                            <span
                                                className={`transaction-icon ${
                                                    t.traType === 'Deposit'
                                                        ? 'positive'
                                                        : 'negative'
                                                }`}
                                            >
                                                {t.traType === 'Deposit' ? '↓' : '↑'}
                                            </span>

                                            <strong>{t.traType}</strong>

                                        </td>

                                        <td>{t.traDate}</td>

                                        <td className={
                                            t.traType === 'Deposit'
                                                ? 'amount-positive'
                                                : 'amount-negative'
                                        }>
                                            {t.traType === 'Deposit' ? '+' : '−'}
                                            {money(t.traAmount)}
                                        </td>

                                        <td>

                                            <span className="pill-status">
                                                Completed
                                            </span>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td
                                        colSpan="4"
                                        className="text-center py-5 text-secondary"
                                    >
                                        No transactions yet.
                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    )

}
