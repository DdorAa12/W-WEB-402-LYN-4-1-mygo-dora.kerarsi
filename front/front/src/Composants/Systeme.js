import React, { useEffect, useState } from 'react';
import socket from './io.js';

const Systeme = () => {
    const [Update, setUpdate] = useState({})
    socket.on('update', (rep) => {
        setUpdate(rep)
        console.log(rep)
    })

    useEffect(() => {
        let div = document.getElementById('systeme')
        let text = document.createElement('div')
        text.className = 'msg'
        text.innerText = 'Systeme :' + Update.username + ' ' + Update.event
        div.append(text);
    }, [Update]);

    return (
        <div id="systeme" className='col2'>
        </div>

    )
}

export default Systeme