import './App.css'
import { useCatImage } from '../hooks/useCatImage'
import { Loading } from './Loading'
import { Button } from './Button'

function App() {
  const { catImage, isLoading, handleFetchCatImage } = useCatImage()

  return (
    <>
      <h1>Fetch Custom Hook</h1>
      <div className="image-container">
        {isLoading ? (
          <Loading />
        ) : catImage ? (
          <img
            src={catImage}
            alt="Cat"
            width={300}
            height={300}
            loading="lazy"
          />
        ) : null}
      </div>
      <Button onClick={handleFetchCatImage} disabled={isLoading}>
        Fetch Cat Image
      </Button>
    </>
  )
}

export default App
