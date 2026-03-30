
import { collection,getDocs, addDoc} from "firebase/firestore";
import {db} from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth"
import { auth } from "./firebase"
import { useState,useEffect } from "react";
import HomePage from "./components/home-page"
import CreateProfilePage from "./components/create-profile-page"
import BrowseProfilesPage from "./components/browse-profiles-page"
import SwapRequestsPage from "./components/swap-requests-page"
import FeedbackModal from "./components/feedback-modal"
import LoginPage from "./components/login-page"
import SignupPage from "./components/signup-page"

export default function App() {
  const [currentPage, setCurrentPage] = useState("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const [profiles, setProfiles] = useState([])
  const [swapRequests, setSwapRequests] = useState([])
    const handleCreateProfile = async (profileData) => {

  const dataToSave = {
    name: profileData.name,
    location: profileData.location,
    profilePhoto: profileData.profilePhoto,
    skillsOffered: profileData.skillsOffered,
    skillsWanted: profileData.skillsWanted,
    availability: profileData.availability,
    isPublic: profileData.isPublic
  }
  

  await addDoc(collection(db, "users"), dataToSave)

  setProfiles(prev => [...prev, dataToSave])

  setCurrentPage("browse")
}


   useEffect(() => {
    const fetchProfiles = async () => {
    const querySnapshot = await getDocs(collection(db, "users"))
    const profilesData = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    setProfiles(profilesData)
  }

  fetchProfiles()
}, [])
    // {
      
    //   status: "pending",
    //   type: "received",
  //   },id: 1,
  //     name: "Sarah Johnson",
  //     location: "New York, NY",
  //     profilePhoto: "https://ui-avatars.com/api/?name=Sarah+Johnson&background=0D8ABC&color=fff",
  //     skillsOffered: ["Photoshop", "Graphic Design", "Illustration"],
  //     skillsWanted: ["Web Development", "React"],
  //     availability: ["weekdays", "evenings"],
  //     isPublic: true,
  //   },
  //   {
  //     id: 2,
  //     name: "Mike Chen",
  //     location: "San Francisco, CA",
  //     profilePhoto: "https://ui-avatars.com/api/?name=Mike+Chen&background=F39C12&color=fff",
  //     skillsOffered: ["React", "JavaScript", "Node.js"],
  //     skillsWanted: ["UI/UX Design", "Figma"],
  //     availability: ["weekends", "evenings"],
  //     isPublic: true,
  //   },
  //   {
  //     id: 3,
  //     name: "Emily Rodriguez",
  //     location: "Austin, TX",
  //     profilePhoto: "https://ui-avatars.com/api/?name=Emily+Rodriguez&background=2ECC71&color=fff",
  //     skillsOffered: ["Excel", "Data Analysis", "Python"],
  //     skillsWanted: ["Machine Learning", "SQL"],
  //     availability: ["weekdays"],
  //     isPublic: true,
  //   },
  // ])

  // const [swapRequests, setSwapRequests] = useState([
  //   {
  //     id: 1,
  //     fromUser: "Mike Chen",
  //     toUser: "You",
  //     offeredSkill: "React",
  //     wantedSkill: "Photoshop",
    // {
    //   id: 2,
    //   fromUser: "You",
    //   toUser: "Emily Rodriguez",
    //   offeredSkill: "Graphic Design",
    //   wantedSkill: "Excel",
    //   status: "pending",
    //   type: "sent",
    // },
  

  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [feedbackTarget, setFeedbackTarget] = useState(null)

  const renderNavButtons = (isMobile = false) => (
    <>
      <button
        onClick={() => {
          setCurrentPage("home")
          setMobileMenuOpen(false)
        }}
        className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${currentPage === "home" ? "bg-blue-100 text-blue-700" : "text-gray-500 hover:text-gray-700"
          } ${isMobile ? "text-left" : ""}`}
      >
        Home
      </button>
      <button
        onClick={() => {
          setCurrentPage("browse")
          setMobileMenuOpen(false)
        }}
        className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${currentPage === "browse" ? "bg-blue-100 text-blue-700" : "text-gray-500 hover:text-gray-700"
          } ${isMobile ? "text-left" : ""}`}
      >
        Browse
      </button>
      <button
        onClick={() => {
          setCurrentPage("requests")
          setMobileMenuOpen(false)
        }}
        className={`px-3 py-2 rounded-md text-sm font-medium cursor-pointer ${currentPage === "requests" ? "bg-blue-100 text-blue-700" : "text-gray-500 hover:text-gray-700"
          } ${isMobile ? "text-left" : ""}`}
      >
        Requests
      </button>
      {/* <button
        onClick={() => {
          setCurrentPage("create-profile")
          setMobileMenuOpen(false)
        }}
        className={`bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 cursor-pointer ${isMobile ? "w-full text-left" : ""}`}
      >
        Create Profile
      </button> */}
      <button
  onClick={() => {
    setCurrentPage("login")
    setMobileMenuOpen(false)
  }}
  className="px-3 py-2 rounded-md text-sm font-medium cursor-pointer"
>
  Login
</button>

<button
  onClick={() => {
    setCurrentPage("signup")
    setMobileMenuOpen(false)
  }}
  className="px-3 py-2 rounded-md text-sm font-medium cursor-pointer bg-blue-600 text-white"
>
  Sign Up
</button>
</>
)


  // const handleCreateProfile = (profileData) => {
  //   const newProfile = {
  //     id: profiles.length + 1,
  //     ...profileData,
  //   }
  //   setProfiles([...profiles, newProfile])
  //   setCurrentPage("browse")
  // }
  const handleSignup = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    console.log("User created:", userCredential.user)
  } catch (error) {
    console.error(error.message)
  }
}

  const handleRequestSwap = (targetProfile, offeredSkill, wantedSkill) => {
    const newRequest = {
      id: swapRequests.length + 1,
      fromUser: "You",
      toUser: targetProfile.name,
      offeredSkill,
      wantedSkill,
      status: "pending",
      type: "sent",
    }
    setSwapRequests([...swapRequests, newRequest])
  }

  const handleAcceptRequest = (requestId) => {
    setSwapRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: "accepted" } : req
      )
    )
    setShowFeedbackModal(true)
    setFeedbackTarget(swapRequests.find((req) => req.id === requestId))
  }

  const handleRejectRequest = (requestId) => {
    setSwapRequests((prev) =>
      prev.map((req) =>
        req.id === requestId ? { ...req, status: "rejected" } : req
      )
    )
  }

  const handleDeleteRequest = (requestId) => {
    setSwapRequests((prev) => prev.filter((req) => req.id !== requestId))
  }

  const handleSubmitFeedback = (rating, comment) => {
    console.log("Feedback submitted:", { rating, comment, target: feedbackTarget })
    setShowFeedbackModal(false)
    setFeedbackTarget(null)
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage onNavigate={setCurrentPage} />
      case "create-profile":
        return <CreateProfilePage onSubmit={handleCreateProfile} onNavigate={setCurrentPage} />
      case "browse":
        return <BrowseProfilesPage profiles={profiles} onRequestSwap={handleRequestSwap} onNavigate={setCurrentPage} />
      case "login":
         return <LoginPage onNavigate={setCurrentPage} />
         case "signup":
         return <SignupPage onNavigate={setCurrentPage} />
         case "requests":
        return (
          <SwapRequestsPage
            requests={swapRequests}
            onAccept={handleAcceptRequest}
            onReject={handleRejectRequest}
            onDelete={handleDeleteRequest}
            onNavigate={setCurrentPage}
          />
        )
      default:
        return <HomePage onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-4rem)]">
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-xl font-bold text-gray-900">SkillSwap</h1>

            <div className="sm:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>

            <div className="hidden sm:flex items-center space-x-4">
              {renderNavButtons()}
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="sm:hidden px-4 pb-4 flex flex-col space-y-2">
            {renderNavButtons(true)}
 
          </div>
        )}
      </nav>


      <main className="px-2 sm:px-4 md:px-6 lg:px-8 py-4">{renderCurrentPage()}</main>

      {showFeedbackModal && (
        <FeedbackModal
          isOpen={showFeedbackModal}
          onClose={() => setShowFeedbackModal(false)}
          onSubmit={handleSubmitFeedback}
          targetUser={feedbackTarget?.fromUser}
        />
      )}
    </div>
  )
}