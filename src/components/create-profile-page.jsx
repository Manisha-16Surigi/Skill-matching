

import { useState } from "react"
import { ArrowLeft, Upload, X } from "lucide-react"

const availableSkills = [
  "React",
  "JavaScript",
  "Python",
  "Photoshop",
  "Figma",
  "Excel",
  "Data Analysis",
  "Graphic Design",
  "UI/UX Design",
  "Node.js",
  "SQL",
  "Machine Learning",
  "Illustration",
  "Photography",
  "Video Editing",
  "Marketing",
  "Writing",
  "Public Speaking",
  "Project Management",
  "WordPress",
]

export default function CreateProfilePage({ onSubmit, onNavigate }) {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    profilePhoto: null,
    skillsOffered: [],
    skillsWanted: [],
    availability: [],
    isPublic: true,
  })

  const [skillsOfferedInput, setSkillsOfferedInput] = useState("")
  const [skillsWantedInput, setSkillsWantedInput] = useState("")
  const [showOfferedDropdown, setShowOfferedDropdown] = useState(false)
  const [showWantedDropdown, setShowWantedDropdown] = useState(false)

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAvailabilityChange = (option) => {
    const newAvailability = formData.availability.includes(option)
      ? formData.availability.filter((item) => item !== option)
      : [...formData.availability, option]
    handleInputChange("availability", newAvailability)
  }

  const addSkill = (skill, type) => {
    const field = type === "offered" ? "skillsOffered" : "skillsWanted"
    if (!formData[field].includes(skill)) {
      handleInputChange(field, [...formData[field], skill])
    }
    if (type === "offered") {
      setSkillsOfferedInput("")
      setShowOfferedDropdown(false)
    } else {
      setSkillsWantedInput("")
      setShowWantedDropdown(false)
    }
  }

  const removeSkill = (skill, type) => {
    const field = type === "offered" ? "skillsOffered" : "skillsWanted"
    handleInputChange(
      field,
      formData[field].filter((s) => s !== skill),
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.skillsOffered.length > 0 && formData.skillsWanted.length > 0) {
      onSubmit(formData)
    }
  }

  const filteredOfferedSkills = availableSkills.filter(
    (skill) =>
      skill.toLowerCase().includes(skillsOfferedInput.toLowerCase()) && !formData.skillsOffered.includes(skill),
  )

  const filteredWantedSkills = availableSkills.filter(
    (skill) => skill.toLowerCase().includes(skillsWantedInput.toLowerCase()) && !formData.skillsWanted.includes(skill),
  )

  return (
    <div className="max-w-2xl mx-auto px-4 py-4 sm:py-8">
      <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6">
        <div className="flex items-center mb-4 sm:mb-6">
          <button
            onClick={() => onNavigate("home")}
            className="mr-3 sm:mr-4 p-2 hover:bg-gray-100 rounded-lg touch-manipulation"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Create Your Profile</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location (Optional)</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => handleInputChange("location", e.target.value)}
              placeholder="e.g., New York, NY"
              className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Profile Photo (Optional)</label>
            <label className="border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 text-center hover:border-gray-400 transition-colors touch-manipulation cursor-pointer block">
              <Upload className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleInputChange("profilePhoto", e.target.files[0])}
              />
              {formData.profilePhoto && (
                <div className="mt-4 text-center">
                  <img
                    src={URL.createObjectURL(formData.profilePhoto)}
                    alt="Preview"
                    className="mx-auto rounded-full h-24 w-24 object-cover"
                  />
                </div>
              )}
            </label>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Skills Offered *</label>
            <div className="relative">
              <input
                type="text"
                value={skillsOfferedInput}
                onChange={(e) => setSkillsOfferedInput(e.target.value)}
                onFocus={() => setShowOfferedDropdown(true)}
                placeholder="Type to search skills..."
                className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-sm"
              />
              {showOfferedDropdown && filteredOfferedSkills.length > 0 && (
                <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-48 sm:max-h-40 overflow-y-auto shadow-lg">
                  {filteredOfferedSkills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => addSkill(skill, "offered")}
                      className="w-full text-left px-3 py-3 sm:py-2 hover:bg-gray-100 text-base sm:text-sm touch-manipulation"
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.skillsOffered.map((skill) => (
                <span
                  key={skill}
                  className="bg-blue-100 text-blue-800 px-3 py-1.5 sm:py-1 rounded-full text-sm flex items-center gap-1"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill, "offered")}
                    className="hover:bg-blue-200 rounded-full p-0.5 touch-manipulation"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Skills Wanted *</label>
            <div className="relative">
              <input
                type="text"
                value={skillsWantedInput}
                onChange={(e) => setSkillsWantedInput(e.target.value)}
                onFocus={() => setShowWantedDropdown(true)}
                placeholder="Type to search skills..."
                className="w-full px-3 py-3 sm:py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-base sm:text-sm"
              />
              {showWantedDropdown && filteredWantedSkills.length > 0 && (
                <div className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 max-h-48 sm:max-h-40 overflow-y-auto shadow-lg">
                  {filteredWantedSkills.map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => addSkill(skill, "wanted")}
                      className="w-full text-left px-3 py-3 sm:py-2 hover:bg-gray-100 text-base sm:text-sm touch-manipulation"
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.skillsWanted.map((skill) => (
                <span
                  key={skill}
                  className="bg-green-100 text-green-800 px-3 py-1.5 sm:py-1 rounded-full text-sm flex items-center gap-1"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill, "wanted")}
                    className="hover:bg-green-200 rounded-full p-0.5 touch-manipulation"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Availability</label>
            <div className="space-y-3 sm:space-y-2">
              {["weekdays", "weekends", "evenings", "mornings"].map((option) => (
                <label key={option} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.availability.includes(option)}
                    onChange={() => handleAvailabilityChange(option)}
                    className="mr-3 sm:mr-2 h-5 w-5 sm:h-4 sm:w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                  />
                  <span className="text-sm text-gray-700 capitalize">{option}</span>
                </label>
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 sm:py-3 px-4 rounded-md font-medium hover:bg-blue-700 transition-colors text-base sm:text-sm touch-manipulation min-h-[48px] cursor-pointer"
          >
            Create Profile
          </button>
        </form>
      </div>
    </div>
  )
}
