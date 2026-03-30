import { Check, X, Trash2, Clock, CheckCircle, XCircle } from "lucide-react"

export default function RequestCard({ request, type, onAccept, onReject, onDelete }) {
  const getStatusIcon = () => {
    switch (request.status) {
      case "accepted":
        return <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
      case "rejected":
        return <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600" />
      default:
        return <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600" />
    }
  }

  const getStatusColor = () => {
    switch (request.status) {
      case "accepted":
        return "bg-green-50 border-green-200"
      case "rejected":
        return "bg-red-50 border-red-200"
      default:
        return "bg-white border-gray-200"
    }
  }

  return (
    <div className={`border rounded-lg p-3 sm:p-4 ${getStatusColor()}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {getStatusIcon()}
          <span className="font-medium text-gray-900 text-sm sm:text-base truncate">
            {type === "received" ? request.fromUser : request.toUser}
          </span>
        </div>
        <span className="text-xs text-gray-500 capitalize flex-shrink-0">{request.status}</span>
      </div>
      <div className="mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm space-y-2 sm:space-y-0">
          <div className="flex-1">
            <span className="text-gray-600 text-xs sm:text-sm block mb-1">
              {type === "received" ? "They offer:" : "You offered:"}
            </span>
            <div className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs inline-block">
              {request.offeredSkill}
            </div>
          </div>
          <div className="mx-0 sm:mx-2 text-gray-400 text-center">
            <span className="hidden sm:inline">↔</span>
            <span className="sm:hidden">↓</span>
          </div>
          <div className="flex-1 sm:text-right">
            <span className="text-gray-600 text-xs sm:text-sm block mb-1">
              {type === "received" ? "They want:" : "You want:"}
            </span>
            <div className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs inline-block">
              {request.wantedSkill}
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-2">
        {type === "received" && request.status === "pending" && (
          <>
            <button
              onClick={onAccept}
              className="flex-1 bg-green-600 text-white px-3 py-2.5 sm:py-2 rounded-md text-sm font-medium hover:bg-green-700 flex items-center justify-center gap-1 touch-manipulation min-h-[44px] sm:min-h-[36px] cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span className="hidden sm:inline">Accept</span>
            </button>
            <button
              onClick={onReject}
              className="flex-1 bg-red-600 text-white px-3 py-2.5 sm:py-2 rounded-md text-sm font-medium hover:bg-red-700 flex items-center justify-center gap-1 touch-manipulation min-h-[44px] sm:min-h-[36px] cursor-pointer"
            >
              <X className="w-4 h-4 cursor-pointer" />
              <span className="hidden sm:inline">Reject</span>
            </button>
          </>
        )}

        {(request.status !== "pending" || type === "sent") && (
          <button
            onClick={onDelete}
            className="flex-1 bg-gray-600 text-white px-3 py-2.5 sm:py-2 rounded-md text-sm font-medium hover:bg-gray-700 flex items-center justify-center gap-1 touch-manipulation min-h-[44px] sm:min-h-[36px] cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Delete</span>
          </button>
        )}
      </div>
    </div>
  )
}
