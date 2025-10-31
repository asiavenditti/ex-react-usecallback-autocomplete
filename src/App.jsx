
import './App.css'
import { useCallback, useEffect, useState } from 'react'


function App() {
  const [search, setSearch] = useState('')
  const [products, setProducts] = useState([])

  const fetchDebounced = useCallback(() => {

    fetch(`http://localhost:3333/products?search=${search}`)
      .then(res => res.json())
      .then(data => {
        setProducts(data)
      })
      .catch(err => console.error(err))
  }, [search])

  useEffect(() => {
    const timerId = setTimeout(() => {
      fetchDebounced()
    }, 300)
    return () => clearTimeout(timerId)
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