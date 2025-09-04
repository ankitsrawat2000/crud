import { User, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-black mb-8">
          Welcome
        </h1>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button onClick={() => {navigate("/signin")}} className="bg-white text-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all border-2 border-black flex items-center space-x-2 min-w-[140px]">
            <User className="w-5 h-5" />
            <span>Sign In</span>
          </button>
          <button onClick={() => {navigate("/signup")}} className="bg-black text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-800 transition-all transform hover:scale-105 flex items-center space-x-2 min-w-[140px]">
            <UserPlus className="w-5 h-5" />
            <span>Sign Up</span>
          </button>
        </div>
      </div>
    </div>
  );
}

