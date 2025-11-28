import { useState, useEffect } from 'react'
import { Upload, Trash2, FileText, Calendar } from 'lucide-react'
import { classReportsAPI } from '../services/api'

// Helper to handle both Cloudinary (absolute) and Local (relative) URLs
const getFileUrl = (url) => {
    if (!url) return ''
    if (url.startsWith('http')) return url
    return url // Use relative path - nginx proxy will handle it
}

const ClassResourcesTab = ({ onUpdate }) => {
    const [resources, setResources] = useState([])
    const [showForm, setShowForm] = useState(false)
    const [uploading, setUploading] = useState(false)

    const [formData, setFormData] = useState({
        studentClass: '1',
        section: '',
        category: 'Report Card',
        examType: '',
        academicYear: '2024-2025',
        title: '',
        file: null
    })

    const categories = ['Report Card', 'Attendance Report', 'Study Material', 'Marks CSV', 'Exam Timetable']

    useEffect(() => {
        fetchResources()
    }, [])

    const fetchResources = async () => {
        try {
            const response = await classReportsAPI.getReports({ academicYear: '2024-2025' })
            setResources(response.data)
        } catch (error) {
            console.error('Error fetching resources:', error)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.file) {
            alert('Please select a file')
            return
        }

        setUploading(true)
        try {
            const uploadData = new FormData()
            uploadData.append('file', formData.file)
            uploadData.append('studentClass', formData.studentClass)
            uploadData.append('section', formData.section)
            uploadData.append('category', formData.category)
            uploadData.append('examType', formData.examType)
            uploadData.append('academicYear', formData.academicYear)
            uploadData.append('title', formData.title)

            await classReportsAPI.upload(uploadData)
            setFormData({
                studentClass: '1',
                section: '',
                category: 'Report Card',
                examType: '',
                academicYear: '2024-2025',
                title: '',
                file: null
            })
            setShowForm(false)
            fetchResources()
            if (onUpdate) onUpdate()
        } catch (error) {
            console.error('Error uploading resource:', error)
            alert('Error uploading file: ' + (error.response?.data?.error || error.message))
        } finally {
            setUploading(false)
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this resource?')) {
            try {
                await classReportsAPI.delete(id)
                fetchResources()
                if (onUpdate) onUpdate()
            } catch (error) {
                console.error('Error deleting resource:', error)
            }
        }
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Class Resources</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn-primary flex items-center"
                >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Resource
                </button>
            </div>

            {/* Upload Form */}
            {showForm && (
                <div className="card mb-6">
                    <h3 className="text-lg font-semibold mb-4">Upload New Resource</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Class *</label>
                                <select
                                    value={formData.studentClass}
                                    onChange={(e) => setFormData({ ...formData, studentClass: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                    required
                                >
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(c => (
                                        <option key={c} value={c}>Class {c}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Section</label>
                                <input
                                    type="text"
                                    value={formData.section}
                                    onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                    placeholder="A, B, C (optional)"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                    required
                                >
                                    {categories.map(cat => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Exam Type</label>
                                <input
                                    type="text"
                                    value={formData.examType}
                                    onChange={(e) => setFormData({ ...formData, examType: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                    placeholder="Mid-term, Final, etc. (optional)"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                placeholder="Brief description"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">File (PDF or CSV) *</label>
                            <input
                                type="file"
                                accept=".pdf,.csv"
                                onChange={(e) => setFormData({ ...formData, file: e.target.files[0] })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                required
                            />
                            {formData.file && (
                                <p className="text-sm text-gray-500 mt-2">{formData.file.name}</p>
                            )}
                        </div>
                        <div className="flex space-x-3">
                            <button type="submit" className="btn-primary" disabled={uploading}>
                                {uploading ? 'Uploading...' : 'Upload'}
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Resources List */}
            <div className="space-y-4">
                {resources.map((resource) => (
                    <div key={resource.id} className="card">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                    <FileText className="h-5 w-5 text-school-blue" />
                                    <h3 className="text-lg font-semibold">
                                        Class {resource.studentClass} - {resource.category}
                                    </h3>
                                </div>
                                {resource.title && <p className="text-gray-700 mb-1">{resource.title}</p>}
                                <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                                    {resource.section && <span>Section: {resource.section}</span>}
                                    {resource.examType && <span>Exam: {resource.examType}</span>}
                                    <span className="flex items-center">
                                        <Calendar className="h-4 w-4 mr-1" />
                                        {new Date(resource.uploadedAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                                <a
                                    href={getFileUrl(resource.fileUrl)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-3 py-2 text-sm text-school-blue hover:bg-blue-50 rounded border border-school-blue"
                                >
                                    View/Download
                                </a>
                                <button
                                    onClick={() => handleDelete(resource.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {resources.length === 0 && (
                    <p className="text-center text-gray-500 py-8">No resources uploaded yet</p>
                )}
            </div>
        </div>
    )
}

export default ClassResourcesTab
