import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 shadow-sm border-b border-gray-100">
        <span className="text-xl font-bold text-indigo-600">MyBrand</span>
        <ul className="flex gap-6 text-sm font-medium text-gray-600">
          <li><a href="#" className="hover:text-indigo-600 transition-colors">Home</a></li>
          <li><a href="#" className="hover:text-indigo-600 transition-colors">About</a></li>
          <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h1 className="text-5xl font-extrabold text-gray-900 leading-tight max-w-2xl">
          Build something <span className="text-indigo-600">amazing</span> today
        </h1>
        <p className="mt-5 text-lg text-gray-500 max-w-xl">
          Platform sederhana yang membantu kamu mewujudkan ide menjadi produk nyata — cepat, mudah, dan menyenangkan.
        </p>
        <button className="mt-10 px-8 py-3 bg-indigo-600 text-white text-base font-semibold rounded-xl shadow-md hover:bg-indigo-700 active:scale-95 transition-all">
          Mulai Sekarang
        </button>
      </main>
    </div>
  )
}

export default App
