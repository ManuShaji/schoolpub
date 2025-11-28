import { useState, useEffect } from 'react'
import { Search, Download, FileText, BookOpen, Calendar as CalIcon, BarChart, AlertCircle } from 'lucide-react'
import { classReportsAPI } from '../services/api'

// Helper to handle both Cloudinary (absolute) and Local (relative) URLs
const getFileUrl = (url) => {
    if (!url) return ''
    if (url.startsWith('http')) return url
    return url // Use relative path - nginx proxy will handle it
}

const ResultsPage = () => {
    const [selectedClass, setSelectedClass] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [resources, setResources] = useState([])
    const [loading, setLoading] = useState(false)

    // Marks search state
    const [showMarksSearch, setShowMarksSearch] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [rollNo, setRollNo] = useState('')
    const [marksResults, setMarksResults] = useState(null)
    const [marksLoading, setMarksLoading] = useState(false)

    const categories = [
        { value: 'All', label: 'All Resources', icon: FileText },
        { value: 'Report Card', label: 'Report Cards', icon: FileText },
        { value: 'Study Material', label: 'Study Materials', icon: BookOpen },
        { value: 'Exam Timetable', label: 'Exam Timetables', icon: CalIcon },
        { value: 'Attendance Report', label: 'Attendance', icon: BarChart },
    ]

    useEffect(() => {
        if (selectedClass) {
            fetchResources()
        }
    }, [selectedClass, selectedCategory])

    const fetchResources = async () => {
        setLoading(true)
        try {
            const params = {
                studentClass: selectedClass,
                academicYear: '2024-2025'
            }
            const response = await classReportsAPI.getReports(params)

            let filtered = response.data
            if (selectedCategory !== 'All') {
                filtered = filtered.filter(r => r.category === selectedCategory)
            }

            setResources(filtered)
        } catch (error) {
            console.error('Error fetching resources:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleMarksSearch = async (e) => {
        e.preventDefault()
        if (!searchTerm && !rollNo) {
            alert('Please enter student name or roll number')
            return
        }

        setMarksLoading(true)
        try {
            const params = {
                studentClass: selectedClass,
                searchTerm: searchTerm || undefined,
                rollNo: rollNo || undefined
            }
            const response = await classReportsAPI.searchMarks(params)
            setMarksResults(response.data)
        } catch (error) {
            console.error('Error searching marks:', error)
            alert('Error searching marks: ' + (error.response?.data?.error || error.message))
        } finally {
            setMarksLoading(false)
        }
    }

    const clearMarksSearch = () => {
        setSearchTerm('')
        setRollNo('')
        setMarksResults(null)
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Resources</h1>
                    <p className="text-gray-600">Access your class resources, study materials, and results</p>
                </div>

                {/* Class Selection */}
                {!selectedClass ? (
                    <div className="card max-w-2xl mx-auto">
                        <h2 className="text-xl font-semibold mb-6 text-center">Select Your Class</h2>
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((classNum) => (
                                <button
                                    key={classNum}
                                    onClick={() => setSelectedClass(classNum.toString())}
                                    className="py-6 px-4 bg-gradient-to-br from-school-blue to-blue-600 text-white rounded-lg font-bold text-2xl hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                                >
                                    {classNum}
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div>
                        {/* Selected Class Header */}
                        <div className="card mb-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h2 className="text-2xl font-bold text-school-blue">Class {selectedClass}</h2>
                                    <p className="text-gray-600">Academic Year 2024-2025</p>
                                </div>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => {
                                            setShowMarksSearch(!showMarksSearch)
                                            clearMarksSearch()
                                        }}
                                        className="btn-primary flex items-center"
                                    >
                                        <Search className="h-4 w-4 mr-2" />
                                        {showMarksSearch ? 'Browse Resources' : 'Search Marks'}
                                    </button>
                                    <button
                                        onClick={() => {
                                            setSelectedClass('')
                                            setSelectedCategory('All')
                                            setShowMarksSearch(false)
                                            clearMarksSearch()
                                        }}
                                        className="btn-secondary"
                                    >
                                        Change Class
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Marks Search */}
                        {showMarksSearch && (
                            <div className="card mb-6">
                                <h3 className="text-lg font-semibold mb-4">Search Your Marks</h3>
                                <form onSubmit={handleMarksSearch} className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Student Name
                                            </label>
                                            <input
                                                type="text"
                                                value={searchTerm}
                                                onChange={(e) => setSearchTerm(e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                                placeholder="Enter your name"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Roll Number (if multiple students with same name)
                                            </label>
                                            <input
                                                type="text"
                                                value={rollNo}
                                                onChange={(e) => setRollNo(e.target.value)}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                                placeholder="Enter roll number"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex gap-3">
                                        <button type="submit" className="btn-primary" disabled={marksLoading}>
                                            {marksLoading ? 'Searching...' : 'Search'}
                                        </button>
                                        {marksResults && (
                                            <button type="button" onClick={clearMarksSearch} className="btn-secondary">
                                                Clear
                                            </button>
                                        )}
                                    </div>
                                </form>

                                {/* Marks Results */}
                                {marksResults && (
                                    <div className="mt-6">
                                        {marksResults.count === 0 ? (
                                            <div className="text-center py-8">
                                                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                                                <p className="text-gray-600">No results found</p>
                                            </div>
                                        ) : marksResults.count > 1 ? (
                                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                                                <p className="text-yellow-800 font-medium">
                                                    {marksResults.count} students found with this name. Please enter your roll number to view specific results.
                                                </p>
                                            </div>
                                        ) : (
                                            <div className="overflow-x-auto">
                                                <h4 className="font-semibold mb-3">Your Marks:</h4>
                                                <table className="min-w-full divide-y divide-gray-200">
                                                    <thead className="bg-gray-50">
                                                        <tr>
                                                            {marksResults.headers.map((header, idx) => (
                                                                <th
                                                                    key={idx}
                                                                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                                                >
                                                                    {header}
                                                                </th>
                                                            ))}
                                                        </tr>
                                                    </thead>
                                                    <tbody className="bg-white divide-y divide-gray-200">
                                                        {marksResults.results.map((row, idx) => (
                                                            <tr key={idx}>
                                                                {marksResults.headers.map((header, colIdx) => (
                                                                    <td key={colIdx} className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                                                                        {row[header] || '-'}
                                                                    </td>
                                                                ))}
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {!showMarksSearch && (
                            <>
                                <div className="flex gap-3 mb-6 overflow-x-auto pb-2">
                                    {categories.map((cat) => {
                                        const Icon = cat.icon
                                        return (
                                            <button
                                                key={cat.value}
                                                onClick={() => setSelectedCategory(cat.value)}
                                                className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200 ${selectedCategory === cat.value
                                                    ? 'bg-school-blue text-white'
                                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                                                    }`}
                                            >
                                                <Icon className="h-4 w-4 inline mr-2" />
                                                {cat.label}
                                            </button>
                                        )
                                    })}
                                </div>

                                {loading ? (
                                    <div className="text-center py-12">
                                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-school-blue mx-auto"></div>
                                    </div>
                                ) : resources.length === 0 ? (
                                    <div className="card text-center py-12">
                                        <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                                        <p className="text-gray-500 text-lg">No resources available yet</p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {resources.map((resource) => (
                                            <div key={resource.id} className="card hover:shadow-lg transition-shadow duration-200">
                                                <div className="flex items-start justify-between mb-3">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <div className="bg-blue-100 p-2 rounded">
                                                                <FileText className="h-5 w-5 text-school-blue" />
                                                            </div>
                                                            <div>
                                                                <h3 className="font-semibold text-lg">{resource.category}</h3>
                                                                {resource.examType && (
                                                                    <p className="text-sm text-gray-600">{resource.examType}</p>
                                                                )}
                                                            </div>
                                                        </div>
                                                        {resource.title && (
                                                            <p className="text-gray-700 mb-2">{resource.title}</p>
                                                        )}
                                                        <p className="text-xs text-gray-500">
                                                            Uploaded: {new Date(resource.uploadedAt).toLocaleDateString()}
                                                        </p>
                                                    </div>
                                                </div>
                                                <a
                                                    href={getFileUrl(resource.fileUrl)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn-primary w-full flex items-center justify-center"
                                                >
                                                    <Download className="h-4 w-4 mr-2" />
                                                    View/Download
                                                </a>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ResultsPage
