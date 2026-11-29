
import { useNavigate } from 'react-router-dom'

export default function BackButton({
    to = '/',
    label = 'Back',
    className = ''
}) {

    const navigate = useNavigate()

    const goBack = () => {
        if (window.history.state?.idx > 0) {
            navigate(-1)
        } else {
            navigate(to)
        }
    }

    return (
        <>
            <button
                type="button"
                onClick={goBack}
                className={`bank-back-button ${className}`}
            >
                <span className="back-arrow">←</span>
                <span>{label}</span>
            </button>

            <style>{`

                /* BACK BUTTON */

                .bank-back-button {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 10px;
                    padding: 11px 20px;
                    border: 1px solid #C6A45C;
                    border-radius: 10px;
                    background: #F3EBD9;
                    color: #80652F;
                    font-size: 14px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all .25s ease;
                    margin-bottom: 22px;
                }

                /* HOVER */

                .bank-back-button:hover {
                    color: #FFFFFF;
                    background: #101C35;
                    border-color: #C6A45C;
                    transform: translateX(-3px);
                    box-shadow: 0 5px 14px rgba(16, 28, 53, 0.18);
                }

                /* ACTIVE */

                .bank-back-button:active {
                    transform: scale(0.97);
                }

                /* KEYBOARD FOCUS */

                .bank-back-button:focus-visible {
                    outline: 3px solid rgba(198, 164, 92, 0.40);
                    outline-offset: 3px;
                }

                /* ARROW */

                .back-arrow {
                    font-size: 20px;
                    line-height: 1;
                    transition: transform .25s ease;
                }

                .bank-back-button:hover .back-arrow {
                    transform: translateX(-3px);
                }

                /* DARK MODE */

                [data-theme="dark"] .bank-back-button {
                    color: #E3CB96;
                    background: #302B24;
                    border-color: #806A40;
                }

                [data-theme="dark"] .bank-back-button:hover {
                    color: #101C35;
                    background: #C6A45C;
                    border-color: #C6A45C;
                }

            `}</style>
        </>
    )
}
