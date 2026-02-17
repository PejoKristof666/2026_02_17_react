import { useState, useEffect } from 'react'

function ExtraSection()
{
    const [mennyi, setMennyi] = useState(0)

    useEffect(async () => {
        const response = await fetch('http://127.1.1.1:3000/list')
        const result = await response.json()
        setMennyi(result.lista.length)
    },[])

    return <>
        <section>
            <p>Ennyi a szerveren lévő lista hossza: {mennyi}</p>
        </section>
    </>
}

export default ExtraSection