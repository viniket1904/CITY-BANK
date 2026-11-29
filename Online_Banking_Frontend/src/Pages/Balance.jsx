
import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import axios from 'axios'

import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

import {
    currentAccount,
    money,
    readAccounts,
    saveAccounts
} from '../data/demoData.js'

export default function Balance() {

    const a = currentAccount()

    const [balance, setBalance] = useState(
        Number(a?.balance || 0)
    )

    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {

        if (!a) {
            setLoading(false)
            return
        }

        const getBalance = async () => {

            try {

                const response = await axios.get(
                    `http://localhost:8080/checkBalance/${a.accno}`
                )

                const updatedBalance = Number(response.data || 0)

                setBalance(updatedBalance)

                // Update local account cache

                const accounts = readAccounts()

                const updatedAccounts = accounts.map(x =>
                    String(x.accno) === String(a.accno)
                        ? { ...x, balance: updatedBalance }
                        : x
                )

                saveAccounts(updatedAccounts)

            } catch (error) {

                console.log(error)

                setError(
                    'Unable to fetch your current balance. Please try again.'
                )

            } finally {

                setLoading(false)

            }

        }

        getBalance()

    }, [a?.accno])

    if (!a) {
        return <Navigate to="/login" replace />
    }

    return (

        <div className="container narrow-page">

            <BackButton
                to="/dashboard"
                label="Back to Dashboard"
            />

            <PageHeader
                title="Check balance"
                subtitle="Your current available account balance."
            />

            <div className="balance-detail">

                <div className="balance-detail-icon">
                    ₹
                </div>

                <div className="eyebrow text-white-50">
                    AVAILABLE BALANCE
                </div>

                {loading ? (

                    <div className="balance-detail-amount">
                        Loading...
                    </div>

                ) : (

                    <div className="balance-detail-amount">
                        {money(balance)}
                    </div>

                )}

                <p>
                    Account number · {a.accno}
                </p>

                {error && (
                    <div className="alert alert-danger mt-3">
                        {error}
                    </div>
                )}

            </div>

        </div>

    )

}
