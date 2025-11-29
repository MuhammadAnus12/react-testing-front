import { useState, useEffect, useRef } from 'react'
import { X, Search, MoreHorizontal, Check, Archive, BellOff, FileText } from 'lucide-react'

function NotificationsPanel({ onClose }) {
  const [activeTab, setActiveTab] = useState('All')
  const [showMenu, setShowMenu] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [notificationsList, setNotificationsList] = useState([
    {
      id: 1,
      type: 'request',
      avatar: 'AB',
      name: 'Ashwin Bose',
      action: 'is requesting access to',
      target: 'Design File - Final Project',
      time: '15h',
      bgColor: 'bg-blue-100',
      isRead: false,
      unreadDot: true
    },
    {
      id: 2,
      type: 'comment',
      avatar: '/profile1.jpg',
      name: 'Patrick',
      action: 'added a comment on',
      target: 'Design Assets - Smart Tags file',
      comment: '"Looks perfect, send it for technical review tomorrow!"',
      time: '15h',
      isRead: true
    },
    {
      id: 3,
      type: 'alert',
      icon: '🎨',
      title: 'New Feature Alert!',
      description: "We're pleased to introduce the latest enhancements in our templating experience.",
      action: 'Try now',
      time: '15h',
      bgColor: 'bg-gradient-to-br from-purple-400 to-pink-400',
      isRead: true
    },
    {
      id: 4,
      type: 'file',
      avatar: '/profile2.jpg',
      name: 'Samantha',
      action: 'has shared a file with you',
      file: 'Demo File.pdf',
      fileSize: '2.2 MB',
      time: '15h',
      isRead: true
    },
    {
      id: 5,
      type: 'comment',
      avatar: 'SJ',
      name: 'Steve',
      action: 'and 8 others added comments on',
      target: 'Design Assets - Smart Tags file',
      time: '15h',
      bgColor: 'bg-gray-200',
      isRead: true
    },
    {
      id: 6,
      type: 'info',
      icon: '📊',
      title: 'Lorem',
      description: "Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's",
      time: '15h',
      bgColor: 'bg-gradient-to-br from-green-400 via-blue-400 to-purple-500',
      isRead: true
    },
    {
      id: 7,
      type: 'info',
      icon: '🐍',
      title: 'Lorem',
      description: "Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's",
      time: '15h',
      bgColor: 'bg-gradient-to-br from-blue-500 to-yellow-400',
      isRead: true
    }
  ])

  const menuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowMenu(null)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const toggleMenu = (id) => {
    setShowMenu(showMenu === id ? null : id)
  }

  const markAsRead = (id) => {
    setNotificationsList(notificationsList.map(notif => 
      notif.id === id ? { ...notif, isRead: true, unreadDot: false } : notif
    ))
    setShowMenu(null)
  }

  const markAllAsRead = () => {
    setNotificationsList(notificationsList.map(notif => 
      ({ ...notif, isRead: true, unreadDot: false })
    ))
  }

  const archiveNotification = (id) => {
    setNotificationsList(notificationsList.filter(notif => notif.id !== id))
    setShowMenu(null)
  }

  const unreadCount = notificationsList.filter(n => !n.isRead).length

  const filteredNotifications = notificationsList.filter(notif => {
    const matchesSearch = searchQuery === '' || 
      notif.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notif.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notif.description?.toLowerCase().includes(searchQuery.toLowerCase())
    
    return matchesSearch
  })

  return (
    <div className=" bg-white rounded-xl border border-gray-200">
      <div className="p-3 pb-2">
  <div className="w-64 h-[39px] flex items-center gap-2 pl-1 pr-3 pt-1 pb-1 bg-white border border-[#8F9193] rounded-lg">
    <input
      type="text"
      placeholder="Find what you're looking for"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="flex-1 bg-transparent outline-none text-sm font-medium text-gray-700 placeholder:text-gray-400"
    />
  </div>
</div>

      <div className="px-6 pb-3">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl  font-semibold text-gray-900">Notifications</h2>
          <div className="flex items-center justify-center gap-2">
            <button 
              onClick={markAllAsRead}
              className="text-sm text-[#2E70E8] hover:text-[#2E70E8] font-medium"
            >
              Mark all as read
            </button>
            <button 
              onClick={onClose} 
              className="text-gray-400  hover:text-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex gap-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('All')}
            className={`pb-3 text-sm font-bold transition-colors relative ${
              activeTab === 'All'
                ? 'text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            All {unreadCount > 0 && <span className="ml-1 border  w-5.5 h-5.5 px-1 rounded-full  text-xs text-[#334155] border-[#F2F4F7] bg-[#F2F4F7]">{unreadCount}</span>}
            {activeTab === 'All' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 " />
            )}
          </button>
          <button
            onClick={() => setActiveTab('Mentions')}
            className={`pb-3 text-sm font-bold transition-colors relative ${
              activeTab === 'Mentions'
                ? 'text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Mentions
            {activeTab === 'Mentions' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t" />
            )}
          </button>
        </div>
      </div>

      <div className="max-h-[950px] overflow-y-auto ">
        {filteredNotifications.map((notif, index) => (
          <div
            key={notif.id}
            className={`px-6 py-1  hover:bg-gray-50 transition-colors relative ${
              !notif.isRead ? 'bg-blue-50/50' : 'bg-white'
            } ${index !== filteredNotifications.length - 1 ? 'border-b border-gray-100' : ''}`}
          >
            <div className="flex items-center justify-between gap-2 ">
              {notif.unreadDot && (
                <div className="  absolute left-3 top-7">
                  <div className="w-2 h-2 bg-blue-600 rounded-full" />
                </div>
              )}

              <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white ${notif.bgColor || 'bg-gray-200'}`}>
                {notif.avatar ? (
                  notif.avatar.startsWith('/') ? (
                    <img src={notif.avatar} alt={notif.name} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span className="text-sm font-semibold text-gray-700">{notif.avatar}</span>
                  )
                ) : (
                  <span className="text-2xl">{notif.icon}</span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                {notif.type === 'alert' || notif.type === 'info' ? (
                  <>
                    <h3 className="font-bold text-sm mb-1 text-gray-900">{notif.title}</h3>
                    <p className="text-sm text-gray-600 mb-3 leading-relaxed">{notif.description}</p>
                    {notif.action && (
                      <button className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 transition-colors">
                        {notif.action}
                      </button>
                    )}
                  </>
                ) : (
                  <>
                    <p className="text-sm text-gray-900 leading-relaxed">
                      <span className="font-bold">{notif.name}</span>{' '}
                      <span className="text-gray-600">{notif.action}</span>{' '}
                      {notif.target && <span className="font-bold">{notif.target}.</span>}
                    </p>
                    {notif.comment && (
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed">{notif.comment}</p>
                    )}
                    {notif.file && (
                      <div className="flex items-center gap-2 mt-3">
                        <div className="p-2 bg-blue-50 rounded">
                          <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-900">{notif.file}</span>
                          <span className="text-xs text-gray-500">{notif.fileSize}</span>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="flex flex-col items-end gap-2 ml-4">
                <span className="text-xs text-gray-400 whitespace-nowrap">{notif.time}</span>
                <button
                  onClick={() => toggleMenu(notif.id)}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-1 -mr-1"
                >
                  <MoreHorizontal className="w-5 h-5" />
                </button>

                {showMenu === notif.id && (
                  <div 
                    ref={menuRef}
                    className="absolute right-6 top-16 bg-white border border-gray-200 rounded-lg shadow-2xl py-2 z-20 min-w-[220px]"
                  >
                    <button 
                      onClick={() => markAsRead(notif.id)}
                      className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center justify-between text-gray-700 transition-colors"
                    >
                      <span>Mark as read</span>
                      <Check className="w-4 h-4 text-blue-600" />
                    </button>
                    <button 
                      onClick={() => archiveNotification(notif.id)}
                      className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center text-gray-700 transition-colors"
                    >
                      <span>Archive</span>
                    </button>
                    <button className="w-full px-4 py-2.5 text-left text-sm hover:bg-gray-50 flex items-center text-gray-700 transition-colors">
                      <span>Turn off notifications</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredNotifications.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            <p className="text-sm">No notifications found</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default NotificationsPanel