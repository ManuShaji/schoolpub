import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Users, Award, BookOpen } from 'lucide-react'
import { newsAPI, galleryAPI } from '../services/api'

const HomePage = () => {
  const [latestNews, setLatestNews] = useState([])
  const [latestImages, setLatestImages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [newsResponse, imagesResponse] = await Promise.all([
          newsAPI.getLatest(),
          galleryAPI.getLatest()
        ])
        setLatestNews(newsResponse.data)
        setLatestImages(imagesResponse.data)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const features = [
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: 'Quality Education',
      description: 'Comprehensive curriculum designed for holistic development'
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: 'Experienced Faculty',
      description: 'Dedicated teachers committed to student success'
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: 'Academic Excellence',
      description: 'Consistent track record of outstanding results'
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: 'Modern Facilities',
      description: 'State-of-the-art infrastructure and learning resources'
    }
  ]

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-school-blue"></div>
      </div>
    )
  }

  return (
    <div>
      {/* Hero Section - Clean gradient without background logo */}
      <section className="relative bg-gradient-to-br from-school-blue via-blue-600 to-blue-700 text-white overflow-hidden">
        {/* Subtle geometric pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        {/* Hero Content with fade-in animation */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 animate-fade-in">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up">
              Welcome to Little Angels
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 animate-slide-up delay-100">
              High School - Ongole, Andhra Pradesh
            </p>
            <p className="text-lg mb-8 max-w-3xl mx-auto text-blue-100 animate-slide-up delay-200">
              Nurturing young minds and building future leaders through quality education,
              character development, and holistic growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-300">
              <Link
                to="/about"
                className="bg-white text-school-blue px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Learn More
              </Link>
              <Link
                to="/contact"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-school-blue hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section with hover effects */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Why Choose Little Angels?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center group cursor-pointer p-6 rounded-lg hover:bg-blue-50 transform hover:-translate-y-2 transition-all duration-300"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-school-blue group-hover:bg-school-blue group-hover:text-white group-hover:shadow-lg transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-school-blue transition-colors duration-300">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Section with card animations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="section-title">Latest News & Announcements</h2>
            <Link
              to="/news"
              className="flex items-center text-school-blue hover:text-blue-800 font-medium group"
            >
              View All
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNews.map((news) => (
              <div
                key={news.id}
                className="card hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="text-sm text-gray-500 mb-2">
                  {new Date(news.postedDate).toLocaleDateString()}
                </div>
                <h3 className="text-lg font-semibold mb-2 hover:text-school-blue transition-colors duration-200">{news.title}</h3>
                <p className="text-gray-600 line-clamp-3">{news.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview Section with image hover effects */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="section-title">Photo Gallery</h2>
            <Link
              to="/gallery"
              className="flex items-center text-school-blue hover:text-blue-800 font-medium group"
            >
              View All
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {latestImages.map((image) => (
              <div
                key={image.id}
                className="aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 group"
              >
                <img
                  src={image.imageUrl}
                  alt={image.caption || 'School event'}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeInUp 0.8s ease-out;
        }

        .animate-slide-up {
          animation: slideUp 0.6s ease-out;
          animation-fill-mode: both;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  )
}

export default HomePage