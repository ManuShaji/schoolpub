import { useState, useEffect } from 'react'
import { Filter, Calendar } from 'lucide-react'
import { galleryAPI } from '../services/api'

// Helper to handle both Cloudinary (absolute) and Local (relative) URLs
const getImageUrl = (url) => {
  if (!url) return ''
  if (url.startsWith('http')) return url
  return url // Use relative path - nginx proxy will handle it
}

const GalleryPage = () => {
  const [images, setImages] = useState([])
  const [filteredImages, setFilteredImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedFilter, setSelectedFilter] = useState('All')
  const [eventTags, setEventTags] = useState([])
  const [lightboxImage, setLightboxImage] = useState(null)

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true)
        const response = await galleryAPI.getAll()
        const allImages = response.data
        setImages(allImages)
        setFilteredImages(allImages)

        // Extract unique event tags
        const tags = ['All', ...new Set(allImages.map(img => img.eventTag).filter(Boolean))]
        setEventTags(tags)
      } catch (err) {
        setError('Failed to load gallery images')
        console.error('Error fetching gallery:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchImages()
  }, [])

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter)
    if (filter === 'All') {
      setFilteredImages(images)
    } else {
      setFilteredImages(images.filter(img => img.eventTag === filter))
    }
  }

  const groupedImages = filteredImages.reduce((acc, image) => {
    const tag = image.eventTag || 'General'
    if (!acc[tag]) {
      acc[tag] = []
    }
    acc[tag].push(image)
    return acc
  }, {})

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-school-blue"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-school-blue to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Photo Gallery</h1>
          <p className="text-xl text-blue-100">
            Explore moments from our school events and activities
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center text-gray-600">
              <Filter className="h-5 w-5 mr-2" />
              <span className="font-medium">Filter by:</span>
            </div>
            {eventTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleFilterChange(tag)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${selectedFilter === tag
                  ? 'bg-school-blue text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredImages.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                {selectedFilter === 'All'
                  ? 'No images available in the gallery.'
                  : `No images found for "${selectedFilter}" events.`
                }
              </p>
            </div>
          ) : (
            Object.entries(groupedImages).map(([event, items]) => (
              <div key={event} className="mb-12">
                <div className="flex items-center mb-4">
                  <Calendar className="h-5 w-5 text-school-blue mr-2" />
                  <h3 className="text-2xl font-semibold text-gray-900">{event}</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {items.map((image) => (
                    <button
                      key={image.id}
                      className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200 text-left"
                      onClick={() => setLightboxImage(image)}
                    >
                      <img
                        src={getImageUrl(image.imageUrl)}
                        alt={image.caption || 'School event'}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-200" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white bg-gradient-to-t from-black/70 to-transparent">
                        {image.caption && (
                          <p className="text-sm font-medium mb-1 line-clamp-2">{image.caption}</p>
                        )}
                        <div className="text-xs opacity-80">
                          {new Date(image.uploadedAt).toLocaleDateString()}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {lightboxImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              className="text-white text-2xl mb-4"
              onClick={() => setLightboxImage(null)}
            >
              ✕
            </button>
            <img
              src={getImageUrl(lightboxImage.imageUrl)}
              alt={lightboxImage.caption || 'Gallery item'}
              className="w-full rounded-lg shadow-lg object-contain max-h-[70vh] bg-black"
            />
            <div className="mt-4 text-white">
              {lightboxImage.caption && <p className="text-lg font-semibold">{lightboxImage.caption}</p>}
              <p className="text-sm text-gray-300">
                {lightboxImage.eventTag} • {new Date(lightboxImage.uploadedAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GalleryPage