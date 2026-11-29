
export default function PageHeader({
    eyebrow = 'YOUR BANKING SPACE',
    title,
    subtitle
}) {

    return (

        <div className="page-heading">

            <div className="eyebrow">
                {eyebrow}
            </div>

            <h1>{title}</h1>

            {subtitle && (
                <p>{subtitle}</p>
            )}

        </div>

    )

}
