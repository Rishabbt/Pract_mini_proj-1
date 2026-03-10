import './App.css'
import furImage from './assets/fur.jpg'
const App = () => {
  return (<>
  <div className='mainDiv'>
    <div >
    <img className='img' src={furImage} alt="Furniture" />
  </div>
  <div className='text'>
    <span className='Interior
'>Interior</span>
    <h3>Top 5 Living Rooms Inpirations</h3>
    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quam, accusantium!</p>
    <button>Read more</button>
  </div>
  </div>
  
  </>
  )
}

export default App