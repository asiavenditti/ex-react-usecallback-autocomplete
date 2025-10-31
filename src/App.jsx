
import './App.css'
import { useCallback, useEffect, useState } from 'react'


function App() {
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState([])

  const fetchDebounced = useCallback(() => {
    const timerId = setTimeout(() => {
      fetch(`http://localhost:3333/products?search=${search}`)
        .then(res => res.json())
        .then(data => {
          setProducts(data)
        })
        .catch(err => console.error(err))
    }, 3000)
    return () => clearTimeout(timerId)
  })

  useEffect(() => {
    const clean = fetchDebounced()
    return clean
  }, [fetchDebounced])

  return (
    <>
      <div>
        <input type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)} />


        <h1>Prodotti</h1>

        {products.length > 0 && (
          <ul>
            {products.map(product => {
              return <li key={product.id}>{product.name}</li>
            })}
          </ul>
        )}
      </div>
    </>
  )
}

export default App