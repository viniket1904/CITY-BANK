
import { Link } from 'react-router-dom'

export default function NotFound() {

    return (

        <div className="container text-center py-5">

            <div className="eyebrow">
                404
            </div>

            <h1>Page not found</h1>

            <p className="text-secondary">
                The page you're looking for doesn't exist.
            </p>

            <Link to="/" className="btn btn-primary">
                Return home
            </Link>

        </div>

    )

}
