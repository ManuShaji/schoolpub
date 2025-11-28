import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogOut, FileText, Image, FolderOpen } from 'lucide-react'
import NewsManagement from '../components/NewsManagement'
import GalleryManagement from '../components/GalleryManagement'
import ClassResourcesTab from '../components/ClassResourcesTab'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('news')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  const username = localStorage.getItem('username') || 'Admin'

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/admin/login')
    } else {
      setLoading(false)
    }
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    navigate('/admin/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-school-blue"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, {username}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('news')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'news'
                  ? 'border-school-blue text-school-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <FileText className="h-4 w-4 inline mr-2" />
              News
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'gallery'
                  ? 'border-school-blue text-school-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <Image className="h-4 w-4 inline mr-2" />
              Gallery
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === 'resources'
                  ? 'border-school-blue text-school-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <FolderOpen className="h-4 w-4 inline mr-2" />
              Class Resources
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'news' && <NewsManagement />}
        {activeTab === 'gallery' && <GalleryManagement />}
        {activeTab === 'resources' && <ClassResourcesTab />}
      </div>
    </div>
  )
}

export default AdminDashboard