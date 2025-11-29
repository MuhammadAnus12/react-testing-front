import { useState } from 'react'
import {
  LayoutDashboard,
  GraduationCap,
  ClipboardList,
  BarChart3,
  Shield,
  Diamond,
  MessageSquare,
  MessageCircle,
  Users,
  Settings,
  LogOut
} from 'lucide-react'
import Logo from '../../assets/logo.png'

function Sidebar() {
  const [activeItem, setActiveItem] = useState('Dashboard')

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: GraduationCap, label: 'Courses & Pathways' },
    { icon: ClipboardList, label: 'Assessment Suite' },
    { icon: BarChart3, label: 'Analytics and Reporting' },
    { icon: Shield, label: 'Smart Resume & Profile' },
    { icon: Diamond, label: 'Career Pathways' },
    { icon: MessageSquare, label: 'Discussion Forum' },
    { icon: MessageCircle, label: 'SkillsGPT' },
    { icon: Users, label: 'Mentor Match' }
  ]

  const bottomItems = [
    { icon: Settings, label: 'Settings' },
    { icon: LogOut, label: 'Logout' }
  ]

  return (
    <div className="w-72 h-screen bg-gray-50 flex flex-col">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-2">
          <img 
            src={Logo} 
            alt="MetaTalent Logo" 
            className="w-8 h-8 object-contain"
          />
          <span className="text-2xl font-bold">
            <span className="text-purple-900">META</span>
            <span className="text-gray-600">TALENT</span>
            <span className="text-purple-600">.ai</span>
          </span>
        </div>
      </div>

      {/* Main Menu Items */}
      <nav className="flex-1 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.label
          return (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              className={`w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-left transition-colors ${
                isActive
                  ? 'bg-purple-100 text-purple-900'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* Divider */}
      <div className="mx-6 border-t border-gray-300 " />
      <div className="mx-6 border-t border-gray-300 my-2" />

      {/* Bottom Menu Items */}
      <div className="px-3 pb-6">
        {bottomItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.label}
              className="w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-lg text-left text-gray-700 hover:bg-gray-100 transition-colors"
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default Sidebar