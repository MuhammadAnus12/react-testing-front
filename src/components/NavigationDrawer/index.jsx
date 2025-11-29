import { useNavigate, useLocation } from 'react-router'
import {
  LayoutGrid,
  Users,
  GraduationCap,
  ClipboardCheck,
  UserCheck,
  BarChart3,
  MessageSquare,
  Trophy,
  Megaphone,
  FileCheck,
  Link2,
  Settings,
  LogOut
} from 'lucide-react'
import Logo from '../../assets/logo.png'

function NavigationDrawer() {
  const navigate = useNavigate()
  const location = useLocation()

  const menuItems = [
    { icon: LayoutGrid, label: 'My Organisation', path: '/organisation' },
    { icon: Users, label: 'Talent Pool & Index', path: '/talent-pool' },
    { icon: UserCheck, label: 'Employee Management', path: '/employee' },
    { icon: GraduationCap, label: 'Course Management', path: '/courses' },
    { icon: ClipboardCheck, label: 'Assessment Tracking', path: '/assessment' },
    { icon: UserCheck, label: 'Users & Team', path: '/users-team' },
    { icon: BarChart3, label: 'Analytics and Reporting', path: '/analytics' },
    { icon: MessageSquare, label: 'Messages', path: '/messages' },
    { icon: Trophy, label: 'Rewarding System', path: '/rewards' },
    { icon: Megaphone, label: 'Announcements', path: '/announcements' },
    { icon: FileCheck, label: 'Surveys', path: '/surveys' },
    { icon: Link2, label: 'Integrations', path: '/integrations' }
  ]

  const bottomItems = [
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: LogOut, label: 'Logout', path: '/logout' }
  ]

  return (
    <div className="w-72 h-screen bg-white flex flex-col border-r border-gray-200">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-2">
          <img 
            src={Logo} 
            alt="MetaTalent Logo" 
            className="w-8 h-8 object-contain"
          />
          <span className="text-xl font-bold">
            <span className="text-purple-900">META</span>
            <span className="text-gray-600">TALENT</span>
            <span className="text-purple-600">.ai</span>
          </span>
        </div>
      </div>

      {/* Main Menu Items */}
      <nav className="flex-1 px-3 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-left transition-colors ${
                isActive
                  ? 'bg-purple-50 text-purple-900 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Divider */}
      <div className="mx-3 border-t border-gray-200 my-2" />

      {/* Bottom Menu Items */}
      <div className="px-3">
        {bottomItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-left transition-colors ${
                isActive
                  ? 'bg-purple-50 text-purple-900 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* Upgrade Card */}
      <div className="m-4 p-5 bg-gradient-to-br from-purple-600 to-blue-500 rounded-2xl text-white">
        <h3 className="text-lg font-bold mb-2">Upgrade to Premium today</h3>
        <p className="text-sm text-purple-100 mb-4">
          Gain exclusive content to take your skills to new heights
        </p>
        <button className="w-full bg-white text-purple-900 font-semibold py-2.5 px-4 rounded-full hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
          Go Pro
          <span>→</span>
        </button>
      </div>
    </div>
  )
}

export default NavigationDrawer