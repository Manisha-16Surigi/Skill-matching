import { ArrowLeft } from "lucide-react"
import RequestCard from "./request-card"

export default function SwapRequestsPage({ requests, onAccept, onReject, onDelete, onNavigate }) {
  const receivedRequests = requests.filter((req) => req.type === "received" && req.status === "pending")
  const sentRequests = requests.filter((req) => req.type === "sent")

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-4rem)] max-w-6xl mx-auto px-4 py-4 sm:py-8max-w-6xl sm:py-8">
      <div className="flex items-center mb-4 sm:mb-6">
        <button
          onClick={() => onNavigate("home")}
          className="mr-3 sm:mr-4 p-2 hover:bg-gray-100 rounded-lg touch-manipulation"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Swap Requests</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">
            Received Requests ({receivedRequests.length})
          </h2>
          <div className="space-y-3 sm:space-y-4">
            {receivedRequests.length > 0 ? (
              receivedRequests.map((request) => (
                <RequestCard
                  key={request.id}
                  request={request}
                  type="received"
                  onAccept={() => onAccept(request.id)}
                  onReject={() => onReject(request.id)}
                  onDelete={() => onDelete(request.id)}
                />
              ))
            ) : (
              <div className="text-center py-6 sm:py-8 text-gray-500 bg-gray-50 rounded-lg">
                <p className="text-sm sm:text-base">No pending requests received</p>
              </div>
            )}
          </div>
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Sent Requests ({sentRequests.length})</h2>
          <div className="space-y-3 sm:space-y-4">
            {sentRequests.length > 0 ? (
              sentRequests.map((request) => (
                <RequestCard key={request.id} request={request} type="sent" onDelete={() => onDelete(request.id)} />
              ))
            ) : (
              <div className="text-center py-6 sm:py-8 text-gray-500 bg-gray-50 rounded-lg">
                <p className="text-sm sm:text-base">No requests sent yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
