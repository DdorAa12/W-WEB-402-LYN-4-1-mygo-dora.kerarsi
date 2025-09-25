import Chat from "./Chat";
import React, { useEffect, useState } from 'react'
import socket from './io.js';
import Login from "./Login";

const Room = ({ setCurrentRoom }) => {

    // console.log('Chat render', setCurrentRoom(1) );
    const [rooms, setRomms] = useState([])

    socket.on('all_room', (rep) => {
        setRomms(rep)
        console.log(rep)
        console.log("allrooms")
    })

    const creatRoom = (e) => {
        e.preventDefault()
        let newRoom = document.getElementById('room').value
        const names = rooms.reduceooms((acc, item) => {
            acc.push(item.name);
            return acc;
        }, [])
        console.log(names)
        const found = names.find((elem) => elem == newRoom)
        if (!found || rooms.length == 0) {
            socket.emit('new_room', newRoom)
            console.log('newroom')
            document.getElementById('room').value = ''
        }
        else {
            alert('choisit un autre nom')

        }
    }
    const handleJoin = (index) => {
        socket.emit('joinRoom', index)
        let login = localStorage.getItem('login')
        console.log('login:' + login)
        console.log('Setting up message listener');
        setCurrentRoom(index)
    }



    return (
        <div className="row2 ">
            <form onSubmit={creatRoom} id="rooms">
                <input name="room" type="text" id="room" required />
                <button>Create a new Room</button>
            </form>
            <div className={"chanel-container"}>
                {rooms.map((room, index) =>
                    <div className={'chanel'} onClick={() => handleJoin(index)}>
                        {room.name}
                    </div>
                )}
            </div>

        </div>

    )
}

export default Room;