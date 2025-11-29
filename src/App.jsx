import { useState } from 'react'
import './App.css'
import Sidebar from './components/SideBar'
import NotificationsPanel from './components/NotificationPanel'
import Content from './components/Content'

function App() {
  const [showNotifications, setShowNotifications] = useState(true)

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div>
          {showNotifications && (
            <div className='max-w-2xl'>
              <NotificationsPanel onClose={() => setShowNotifications(false)} />
            </div>
          )}
      </div>
    </div>
  )
}

export default App