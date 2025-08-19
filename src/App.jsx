import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Sign from "./pages/Sign";
import Chatpage from "./pages/Chatpage";

function App() {
  return (
    <Router>
      <Routes>
        {/* Login + Signup use card layout */}
        <Route
          path="/login"
          element={
            <div className="flex justify-center items-center min-h-screen bg-[url('https://images.wallpapersden.com/image/download/swirl-digital-abstract_a2xna2eUmZqaraWkpJRobWllrWdma2U.jpg')]">
              <div className="w-full max-w-md bg-white/10 backdrop-blur-md shadow-xl rounded-2xl p-6 border border-white/20">
                <nav className="flex justify-between mb-6 text-blue-300">
                  <Link to="/login" className="hover:underline">
                    Login
                  </Link>
                  <Link to="/signup" className="hover:underline">
                    Sign Up
                  </Link>
                  <Link to="/chat" className="hover:underline">
                    Chat
                  </Link>
                </nav>
                <Login />
              </div>
            </div>
          }
        />

        <Route
          path="/signup"
          element={
            <div className="flex justify-center items-center min-h-screen bg-[url('https://images.wallpapersden.com/image/download/swirl-digital-abstract_a2xna2eUmZqaraWkpJRobWllrWdma2U.jpg')]">
              <div className="w-full max-w-md bg-white/10 backdrop-blur-md shadow-xl rounded-2xl p-6 border border-white/20">
                <nav className="flex justify-between mb-6 text-blue-300">
                  <Link to="/login" className="hover:underline">
                    Login
                  </Link>
                  <Link to="/signup" className="hover:underline">
                    Sign Up
                  </Link>
                  <Link to="/chat" className="hover:underline">
                    Chat
                  </Link>
                </nav>
                <Sign />
              </div>
            </div>
          }
        />

        {/* ChatPage is full screen on its own */}
        <Route path="/chat" element={<Chatpage />} />

        {/* Redirect root to login */}
        <Route
          path="/"
          element={
            <div className="flex justify-center items-center min-h-screen bg-[url('https://images.wallpapersden.com/image/download/swirl-digital-abstract_a2xna2eUmZqaraWkpJRobWllrWdma2U.jpg')]">
              <div className="w-full max-w-md bg-white/10 backdrop-blur-md shadow-xl rounded-2xl p-6 border border-white/20">
                <nav className="flex justify-between mb-6 text-blue-300">
                  <Link to="/login" className="hover:underline">
                    Login
                  </Link>
                  <Link to="/signup" className="hover:underline">
                    Sign Up
                  </Link>
                  <Link to="/chat" className="hover:underline">
                    Chat
                  </Link>
                </nav>
                <Login />
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
