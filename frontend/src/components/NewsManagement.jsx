import { useState, useEffect } from 'react'
import { Plus, Edit, Trash2, Calendar } from 'lucide-react'
import { newsAPI } from '../services/api'

const NewsManagement = () => {
    const [news, setNews] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [editingNews, setEditingNews] = useState(null)
    const [newsForm, setNewsForm] = useState({ title: '', content: '' })

    useEffect(() => {
        fetchNews()
    }, [])

    const fetchNews = async () => {
        try {
            const response = await newsAPI.getAll()
            setNews(response.data)
        } catch (error) {
            console.error('Error fetching news:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (editingNews) {
                await newsAPI.update(editingNews.id, newsForm)
            } else {
                await newsAPI.create(newsForm)
            }
            setNewsForm({ title: '', content: '' })
            setShowForm(false)
            setEditingNews(null)
            fetchNews()
        } catch (error) {
            console.error('Error saving news:', error)
            alert('Error saving news: ' + (error.response?.data?.message || error.message))
        }
    }

    const handleEdit = (newsItem) => {
        setEditingNews(newsItem)
        setNewsForm({ title: newsItem.title, content: newsItem.content })
        setShowForm(true)
    }

    const handleDelete = async (id) => {
        if (window.confirm('Delete this news article?')) {
            try {
                await newsAPI.delete(id)
                fetchNews()
            } catch (error) {
                console.error('Error deleting news:', error)
            }
        }
    }

    if (loading) {
        return <div className="text-center py-8">Loading...</div>
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">News Articles</h2>
                <button
                    onClick={() => {
                        setShowForm(true)
                        setEditingNews(null)
                        setNewsForm({ title: '', content: '' })
                    }}
                    className="btn-primary flex items-center"
                >
                    <Plus className="h-4 w-4 mr-2" />
                    Add News
                </button>
            </div>

            {/* Form */}
            {showForm && (
                <div className="card mb-6">
                    <h3 className="text-lg font-semibold mb-4">
                        {editingNews ? 'Edit News' : 'Add News'}
                    </h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                            <input
                                type="text"
                                value={newsForm.title}
                                onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                            <textarea
                                value={newsForm.content}
                                onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                                rows="4"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                required
                            />
                        </div>
                        <div className="flex space-x-3">
                            <button type="submit" className="btn-primary">
                                {editingNews ? 'Update' : 'Create'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setShowForm(false)
                                    setEditingNews(null)
                                }}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* News List */}
            <div className="space-y-4">
                {news.map((article) => (
                    <div key={article.id} className="card">
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold mb-2">{article.title}</h3>
                                <p className="text-gray-600 mb-2">{article.content}</p>
                                <div className="flex items-center text-sm text-gray-500">
                                    <Calendar className="h-4 w-4 mr-1" />
                                    {new Date(article.postedDate).toLocaleDateString()}
                                </div>
                            </div>
                            <div className="flex space-x-2 ml-4">
                                <button
                                    onClick={() => handleEdit(article)}
                                    className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                                >
                                    <Edit className="h-4 w-4" />
                                </button>
                                <button
                                    onClick={() => handleDelete(article.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {news.length === 0 && (
                    <p className="text-center text-gray-500 py-8">No news articles yet</p>
                )}
            </div>
        </div>
    )
}

export default NewsManagement
