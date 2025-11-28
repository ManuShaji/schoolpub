import { useState, useEffect } from 'react'
import { Upload, Trash2, Calendar } from 'lucide-react'
import { galleryAPI } from '../services/api'

// Helper to handle both Cloudinary (absolute) and Local (relative) URLs
const getImageUrl = (url) => {
    if (!url) return ''
    if (url.startsWith('http')) return url
    return url // Use relative path - nginx proxy will handle it
}

const GalleryManagement = () => {
    const [gallery, setGallery] = useState([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [selectedFiles, setSelectedFiles] = useState([])
    const [galleryForm, setGalleryForm] = useState({ caption: '', eventTag: '' })

    useEffect(() => {
        fetchGallery()
    }, [])

    const fetchGallery = async () => {
        try {
            const response = await galleryAPI.getAll()
            setGallery(response.data)
        } catch (error) {
            console.error('Error fetching gallery:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!selectedFiles.length) {
            alert('Please select at least one image')
            return
        }

        try {
            const formData = new FormData()
            selectedFiles.forEach((file) => formData.append('files', file))
            if (galleryForm.caption) {
                selectedFiles.forEach(() => formData.append('captions', galleryForm.caption))
            }
            formData.append('eventTag', galleryForm.eventTag)

            await galleryAPI.uploadBatch(formData)
            setGalleryForm({ caption: '', eventTag: '' })
            setSelectedFiles([])
            setShowForm(false)
            fetchGallery()
        } catch (error) {
            console.error('Error uploading image:', error)
            alert('Error uploading image: ' + (error.response?.data?.message || error.message))
        }
    }

    const handleDelete = async (id) => {
        if (window.confirm('Delete this image?')) {
            try {
                await galleryAPI.delete(id)
                fetchGallery()
            } catch (error) {
                console.error('Error deleting image:', error)
            }
        }
    }

    if (loading) {
        return <div className="text-center py-8">Loading...</div>
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Gallery Images</h2>
                <button
                    onClick={() => setShowForm(true)}
                    className="btn-primary flex items-center"
                >
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Image
                </button>
            </div>

            {/* Upload Form */}
            {showForm && (
                <div className="card mb-6">
                    <h3 className="text-lg font-semibold mb-4">Upload Image</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Image File(s)
                            </label>
                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={(e) => setSelectedFiles(Array.from(e.target.files))}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                required
                            />
                            {selectedFiles.length > 0 && (
                                <p className="text-sm text-gray-500 mt-2">
                                    {selectedFiles.length} file{selectedFiles.length > 1 && 's'} selected
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Caption</label>
                            <input
                                type="text"
                                value={galleryForm.caption}
                                onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                placeholder="Optional"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Event Tag</label>
                            <input
                                type="text"
                                value={galleryForm.eventTag}
                                onChange={(e) => setGalleryForm({ ...galleryForm, eventTag: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-school-blue focus:border-school-blue"
                                placeholder="e.g., Sports, Academic, Cultural"
                            />
                        </div>
                        <div className="flex space-x-3">
                            <button type="submit" className="btn-primary">
                                Upload
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setShowForm(false)
                                    setGalleryForm({ caption: '', eventTag: '' })
                                    setSelectedFiles([])
                                }}
                                className="btn-secondary"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gallery.map((image) => (
                    <div key={image.id} className="card">
                        <img
                            src={getImageUrl(image.imageUrl)}
                            alt={image.caption || 'Gallery image'}
                            className="w-full h-48 object-cover rounded-lg mb-4"
                        />
                        <div className="space-y-2">
                            {image.caption && <p className="font-medium">{image.caption}</p>}
                            {image.eventTag && <p className="text-sm text-gray-600">Event: {image.eventTag}</p>}
                            <p className="text-sm text-gray-500 flex items-center">
                                <Calendar className="h-4 w-4 mr-1" />
                                {new Date(image.uploadedAt).toLocaleDateString()}
                            </p>
                            <div className="flex justify-end">
                                <button
                                    onClick={() => handleDelete(image.id)}
                                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {gallery.length === 0 && (
                    <p className="col-span-full text-center text-gray-500 py-8">No images uploaded yet</p>
                )}
            </div>
        </div>
    )
}

export default GalleryManagement
