import Room from './Room'
import { useNavigate } from 'react-router-dom';
import socket from './io.js';


const Login = ({ setIsAuth }) => {

    const navigate = useNavigate();


    const handleSubmit = (e) => {
        e.preventDefault()
        let username = document.getElementById('username').value
        socket.emit("setUsername", username)
        // console.log(username)
        setIsAuth(true)
        navigate('/rooms')
    }

    return (
        <div id="authForm" >
            <h1>Let's Talk</h1>
            <form onSubmit={handleSubmit}>
                <input name="username" type="text" id="username" required />
                <button>Se connecter</button>
            </form>
        </div>
    )
}

export default Login;