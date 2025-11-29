import React from 'react'
import NavigationDrawer from '../../components/NavigationDrawer'
import Content from '../../components/Content'

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <NavigationDrawer />
      
      <div className="flex-1">
        <Content/>
      </div>
      
    </div>
  )
}

export default Dashboard