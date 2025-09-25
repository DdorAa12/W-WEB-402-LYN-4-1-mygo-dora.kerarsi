import React, { useEffect, useState } from 'react';
import socket from './io.js';
import Systeme from './Systeme.js';


const Chat = ({ currentRoom }) => {
    console.log(currentRoom)
    const [IsRoom, setRoom] = useState(1)
    const [newMsg, setMsg] = useState('')
    console.log('verif socket front ' + socket.id)

    

    socket.on('message', (username, msg) => {
        console.log('Message event received by client');
        console.log('Message:', msg, 'Username:', username);
        setMsg({ username: username, message: msg });
    });


    useEffect(() => {
        if (Object.entries(newMsg).length != 0) {
            console.log(newMsg.username)
            let div = document.getElementById('chat')
            let text = document.createElement('div')
            text.className = 'msg'
            text.innerText = newMsg.username + ': ' + newMsg.message
            div.append(text);
        }
    }, [newMsg]);

    const Send = (event) => {
        event.preventDefault();
        let msg = document.getElementById('message').value;
        console.log('data a envoyé: ' + msg, socket.id, currentRoom)
        socket.emit('message', socket.id, currentRoom, msg)
        document.getElementById('message').value = ''
        console.log('msg envoyé')
    }

    const Leave = () => {
        socket.emit("leaveRoom", currentRoom)
        // setRoom(0)

    }

    return (
        <div className="row1">
            <button onClick={Leave}>Quitter le salon</button>

            < div id="chat" className='col1'>
                <form id="form" onSubmit={Send}>
                    <input type="text" id="message" />
                    <button>Send</button>
                </form>
            </div >
            <div id="systeme" className='col2'>
                <Systeme />
            </div>
        </div >

    )
}

export default Chat;