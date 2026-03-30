import { useState } from "react"
import { Search, ArrowLeft } from "lucide-react"
import ProfileCard from "./profile-card"
import RequestSwapModal from "./request-swap-modal"
import { findMatches } from "../matchSkills"

export default function BrowseProfilesPage({ profiles, onRequestSwap, onNavigate }) {
  const [searchTerm, setSearchTerm] = useState("")
  const currentUser =profiles.length>0?profiles[0]:null
  const [selectedProfile, setSelectedProfile] = useState(null)
  const [showRequestModal, setShowRequestModal] = useState(false)

  const filteredProfiles = profiles.filter((profile) => {
    if (!searchTerm) return true
    const searchLower = searchTerm.toLowerCase()
    return (
      profile.skillsOffered.some((skill) => skill.toLowerCase().includes(searchLower)) ||
      profile.skillsWanted.some((skill) => skill.toLowerCase().includes(searchLower)) ||
      profile.name.toLowerCase().includes(searchLower)
    )
  })
 const matchedProfiles = currentUser
  ? findMatches(currentUser, filteredProfiles)
  : filteredProfiles

  const handleRequestSwap = (profile) => {
    setSelectedProfile(profile)
    setShowRequestModal(true)
  }

  const handleSubmitRequest = (offeredSkill, wantedSkill) => {
    onRequestSwap(selectedProfile, offeredSkill, wantedSkill)
    setShowRequestModal(false)
    setSelectedProfile(null)
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-4rem)] max-w-7xl mx-auto px-4 py-4 sm:py-8">
      <div className="flex items-center mb-4 sm:mb-6">
        <button
          onClick={() => onNavigate("home")}
          className="mr-3 sm:mr-4 p-2 hover:bg-gray-100 rounded-lg touch-manipulation"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Browse Profiles</h1>
      </div>
      <div className="relative mb-6 sm:mb-8">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search by skill (e.g., Photoshop, Excel, React)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-sm"
        />
      </div>
      <div className="mb-4 sm:mb-6">
        <p className="text-gray-600 text-sm sm:text-base">
          {matchedProfiles.length} profile{filteredProfiles.length !== 1 ? "s" : ""} found
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {matchedProfiles.map((profile) => (
          <ProfileCard key={profile.id} profile={profile} onRequestSwap={() => handleRequestSwap(profile)} />
        ))}
      </div>
      {filteredProfiles.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 sm:w-16 sm:h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No profiles found</h3>
          <p className="text-gray-600">Try adjusting your search terms or browse all profiles.</p>
        </div>
      )}
      {showRequestModal && selectedProfile && (
        <RequestSwapModal
          isOpen={showRequestModal}
          onClose={() => setShowRequestModal(false)}
          profile={selectedProfile}
          onSubmit={handleSubmitRequest}
        />
      )}
    </div>
  )
}
