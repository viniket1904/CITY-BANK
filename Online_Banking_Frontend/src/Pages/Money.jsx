
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import axios from 'axios'

import PageHeader from '../Components/PageHeader.jsx'
import BackButton from '../Components/BackButton.jsx'

import {
    currentAccount,
    readAccounts,
    saveAccounts,
    money
} from '../data/demoData.js'

export default function Money({ type }) {

    const a = currentAccount()

    const [amount, setAmount] = useState('')
    const [balance, setBalance] = useState(a?.balance || 0)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    if (!a) {
        return <Navigate to="/login" replace />
    }

    const submit = async (e) => {

        e.preventDefault()

        setError('')
        setMessage('')

        const value = Number(amount)

        if (!Number.isFinite(value) || value <= 0) {
            setError('Enter an amount greater than zero.')
            return
        }

        try {

            setLoading(true)

            let response

            if (type === 'Deposit') {

                response = await axios.put(
                    `http://localhost:8080/deposit/${a.accno}/${value}`
                )

            } else {

                response = await axios.put(
                    `http://localhost:8080/withdraw/${a.accno}/${value}`
                )

            }

            const result = response.data

            if (
                typeof result === 'string' &&
                result.toLowerCase().includes('successfully')
            ) {

                setMessage(
                    `${type} of ${money(value)} completed successfully.`
                )

                setAmount('')

                // GET UPDATED BALANCE FROM SQL SERVER

                try {

                    const balanceResponse = await axios.get(
                        `http://localhost:8080/checkBalance/${a.accno}`
                    )

                    const updatedBalance = Number(balanceResponse.data)

                    setBalance(updatedBalance)

                    // UPDATE LOCAL ACCOUNT DATA

                    const accounts = readAccounts()

                    const updatedAccounts = accounts.map(x =>
                        String(x.accno) === String(a.accno)
                            ? { ...x, balance: updatedBalance }
                            : x
                    )

                    saveAccounts(updatedAccounts)

                } catch (balanceError) {

                    console.log(balanceError)

                    setError(
                        'Transaction successful, but unable to refresh the latest balance.'
                    )

                }

            } else {

                setError(
                    result || 'Transaction could not be completed.'
                )

            }

        } catch (error) {

            console.log(error)

            setError(
                typeof error.response?.data === 'string'
                    ? error.response.data
                    : 'Transaction failed. Please try again.'
            )

        } finally {

            setLoading(false)

        }
    }

    return (

        <div className="container narrow-page">

            <BackButton
                to="/dashboard"
                label="Back to Dashboard"
            />

            <PageHeader
                title={`${type} money`}
                subtitle={
                    type === 'Deposit'
                        ? 'Add money to your account.'
                        : 'Withdraw money from your available balance.'
                }
            />

            <div className="form-card money-card">

                <div className="money-summary">

                    <span>Current balance</span>

                    <strong>{money(balance)}</strong>

                </div>

                <form onSubmit={submit}>

                    <label className="form-label">
                        Amount (INR)
                    </label>

                    <div className="input-group input-group-lg">

                        <span className="input-group-text">
                            ₹
                        </span>

                        <input
                            className="form-control"
                            type="number"
                            min="0.01"
                            step="0.01"
                            placeholder="Enter amount"
                            value={amount}
                            onChange={e => setAmount(e.target.value)}
                            required
                        />

                    </div>

                    {error && (
                        <div className="alert alert-danger mt-3">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="alert alert-success mt-3">
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary btn-lg w-100 mt-4"
                        disabled={loading}
                    >
                        {loading
                            ? 'Processing...'
                            : `Confirm ${type.toLowerCase()}`
                        }
                    </button>

                    <button
                        type="button"
                        className="btn btn-link w-100 mt-2"
                        onClick={() => navigate('/dashboard')}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                </form>

            </div>

        </div>

    )

}
