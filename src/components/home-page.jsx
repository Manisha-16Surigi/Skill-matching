import { Users, ArrowRight, Star, Zap } from "lucide-react"

export default function HomePage({ onNavigate }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 lg:pt-20 pb-8 sm:pb-12 lg:pb-16">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
           
            <span className="text-blue-600"> LearnXChange</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
            Connect with like-minded individuals and exchange skills. Learn something new while teaching what you know
            best.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <button
              onClick={() => onNavigate("create-profile")}
              className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] touch-manipulation cursor-pointer"
            >
              Create Profile
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => onNavigate("browse")}
              className="bg-white text-blue-600 border-2 border-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px] touch-manipulation cursor-pointer"
            >
              Browse Skills
              <Users className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
        <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 px-4">
          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm text-center">
            <div className="bg-blue-100 w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Users className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Connect</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Find people with complementary skills in your area or online.
            </p>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm text-center">
            <div className="bg-green-100 w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Exchange</h3>
            <p className="text-gray-600 text-sm sm:text-base">Trade your expertise for skills you want to learn.</p>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm text-center sm:col-span-2 lg:col-span-1">
            <div className="bg-yellow-100 w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Star className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold mb-2">Grow</h3>
            <p className="text-gray-600 text-sm sm:text-base">Expand your skillset and help others do the same.</p>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 bg-white rounded-2xl p-6 sm:p-8 shadow-sm mx-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-blue-600">500+</div>
              <div className="text-gray-600 text-sm sm:text-base">Active Users</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-green-600">1,200+</div>
              <div className="text-gray-600 text-sm sm:text-base">Skills Shared</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-purple-600">800+</div>
              <div className="text-gray-600 text-sm:text-base">Successful Swaps</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-orange-600">4.8★</div>
              <div className="text-gray-600 text-sm:text-base">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
