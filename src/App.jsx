import './index.css' 
import AnimationCards from './components/AnimationCards'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Pagedone Animations
      </h1>
      <AnimationCards />
    </div>
  )
}