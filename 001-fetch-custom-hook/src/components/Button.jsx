import './Button.css'
import { Loading } from './Loading'

export const Button = ({ onClick, children, disabled, loading }) => {
    return (
        <>
            <button onClick={onClick} className="button" disabled={disabled} loading={loading} >
                {loading ? <Loading /> : children}
            </button>
        </>
    )
}
