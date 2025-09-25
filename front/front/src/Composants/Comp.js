import Room from './Room.js';
import Chat from './Chat'
import socket from './io.js';
import React, { useEffect, useState } from 'react';


const Comp = (isAuth) => {
    const [IsRoom, setRoom] = useState(1)
    const [currentRoom, setCurrentRoom] = useState(null)

    return (
        <div id='container' >
            <Chat currentRoom={currentRoom} className="bg-red-100" />
            <Room isAuth={isAuth} setCurrentRoom={setCurrentRoom} className="bg-red-100"  />
        </div>
    )

}

export default Comp;