import { useState, useEffect } from 'react'

function List()
{
    const [lista, setLista] = useState([])

    async function LoadData()
    {
        const response = await fetch('http://127.1.1.1:3000/list')
        const result = await response.json()
        setMennyi(result.lista)
    }

    return <>
        <section>
            <p>A szerveren lévő lista:</p>
            <ul>
                {lista.map(item => <>
                    <li key={lista.indexOf(item)}>{item}</li>
                </>)}
            </ul>
        </section>
    </>
}

export default List