import { MapPin, Clock } from "lucide-react"

export default function ProfileCard({ profile, onRequestSwap }) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center mb-4">
        <img
          src={
            // profile.profilePhoto instanceof File
            //   ? URL.createObjectURL(profile.profilePhoto)
            //   : profile.profilePhoto || "/placeholder.svg"
            profile.profilePhoto ||
    `https://ui-avatars.com/api/?name=${profile.name}`
          }
          alt={profile.name}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover mr-3 flex-shrink-0"
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{profile.name}</h3>
            <p className="text-xs text-green-600 font-medium">
    Match Score: {profile.matchScore}
  </p>

          {profile.location && (
            <div className="flex items-center text-xs sm:text-sm text-gray-500 mt-1">
              <MapPin className="w-3 h-3 mr-1 flex-shrink-0" />
              <span className="truncate">{profile.location}</span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-4">
        <h4 className="text-xs sm:text-sm font-medium text-gray-700 mb-2">Offers:</h4>
        <div className="flex flex-wrap gap-1">
          {profile.skillsOffered.slice(0, 3).map((skill) => (
            <span key={skill} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
              {skill}
            </span>
          ))}
          {profile.skillsOffered.length > 3 && (
            <span className="text-xs text-gray-500">+{profile.skillsOffered.length - 3} more</span>
          )}
        </div>
      </div>
      <div className="mb-4">
        <h4 className="text-xs sm:text-sm font-medium text-gray-700 mb-2">Wants:</h4>
        <div className="flex flex-wrap gap-1">
          {profile.skillsWanted.slice(0, 3).map((skill) => (
            <span key={skill} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
              {skill}
            </span>
          ))}
          {profile.skillsWanted.length > 3 && (
            <span className="text-xs text-gray-500">+{profile.skillsWanted.length - 3} more</span>
          )}
        </div>
      </div>
      {/* {profile.availability.length > 0 && ( */}
      {(profile.availability || []).length > 0 && (
        <div className="mb-4">
          <div className="flex items-center text-xs sm:text-sm text-gray-600">
            <Clock className="w-3 h-3 mr-1 flex-shrink-0" />
            <span className="truncate">Available: {(profile.availability || []).join(", ")} </span>
          </div>
        </div>
      )}
      <button
        onClick={onRequestSwap}
        className="w-full bg-blue-600 text-white py-2.5 sm:py-2 px-4 rounded-md font-medium hover:bg-blue-700 transition-colors text-sm touch-manipulation min-h-[44px] sm:min-h-[36px] cursor-pointer"
      >
        Request Swap
      </button>
    </div>
  )
}
