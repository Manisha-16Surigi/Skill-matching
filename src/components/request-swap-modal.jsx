import { useState } from "react"
import { X } from "lucide-react"

export default function RequestSwapModal({ isOpen, onClose, profile, onSubmit }) {
  const [offeredSkill, setOfferedSkill] = useState("")
  const [wantedSkill, setWantedSkill] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (offeredSkill && wantedSkill) {
      onSubmit(offeredSkill, wantedSkill)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-white/10 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-4 sm:p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Request Skill Swap</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full touch-manipulation">
            <X className="w-5 h-5 cursor-pointer" />
          </button>
        </div>

        <div className="mb-6 p-3 sm:p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center mb-2">
            <img
              src={
               
                 profile.profilePhoto ||
    `https://ui-avatars.com/api/?name=${profile.name}`
              }
              alt={profile.name}
              className="w-8 h-8 rounded-full mr-2 flex-shrink-0"
            />
            <span className="font-medium text-sm sm:text-base">{profile.name}</span>
          </div>
          <div className="text-xs sm:text-sm text-gray-600 space-y-1">
            <p>
              <span className="font-medium">Offers:</span> {profile.skillsOffered.join(", ")}
            </p>
            <p>
              <span className="font-medium">Wants:</span> {profile.skillsWanted.join(", ")}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">What skill will you learn?</label>
            <select
              value={offeredSkill}
              onChange={(e) => setOfferedSkill(e.target.value)}
              className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-sm cursor-pointer"
              required
            >
              <option value="">Select a skill you can learn</option>
              {profile.skillsWanted.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">What skill do you want to offer?</label>
            <select
              value={wantedSkill}
              onChange={(e) => setWantedSkill(e.target.value)}
              className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-sm cursor-pointer"
              required
            >
              <option value="">Select a skill you want to offer</option>
              {profile.skillsOffered.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 sm:py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-base sm:text-sm touch-manipulation min-h-[44px] sm:min-h-[36px] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 sm:py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-base sm:text-sm touch-manipulation min-h-[44px] sm:min-h-[36px] cursor-pointer"
            >
              Send Request
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
