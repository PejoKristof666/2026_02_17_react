import { useState, useEffect } from 'react'

function User()
{
    const [loggedIn, setLoggedIn] = useState(false)

    async function Login(username, password)
    {
        const response = await fetch('http://127.1.1.1:3000/login', {
            method: 'POST',
            header: {'Content-Type':'applcation/json'},
            body:{
                username,
                password
            }
        })
        if(response.ok)
        {
            setLoggedIn(true)
        }
    }
    async function Regiser(username, password, email, birthYear)
    {
        const response = await fetch('http://127.1.1.1:3000/registration')
        const result = await response.json()
        setMennyi(result.lista)
    }

    return <>
        <section>
            {loggedIn ? <>
                <p>Bejelentkezés</p>
                <input type="text" name='loginUsername' id='loginUsername'/>
                <input type="text" name='loginPassword' id='loginPassword'/>
                <button onClick={() => Login(loginUsername.value,loginPassword.value)}>Bejelentkezés</button>
            </> : <>
                
            </>}
        </section>
    </>
}

export default User