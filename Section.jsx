import { useState } from 'react'

function Section()
{
    const [mennyire, setMennyire] = useState(0)

    return <>
        <section>
            <p>Ez itt ennyire jó: </p>
            <button onClick={() => setMennyire(mennyire+1)}>Jobb</button>
        </section>
    </>
}

export default Section