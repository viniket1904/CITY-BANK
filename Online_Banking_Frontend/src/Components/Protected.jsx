
import { Navigate } from 'react-router-dom'
import { currentAccount } from '../data/demoData.js'

export default function Protected({ children }) {

    return currentAccount()
        ? children
        : <Navigate to="/login" replace />

}
