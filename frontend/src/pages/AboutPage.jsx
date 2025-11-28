import { Users, Award, BookOpen, Heart } from 'lucide-react'

const AboutPage = () => {
  const stats = [
    { icon: <Users className="h-6 w-6" />, value: '500+', label: 'Students' },
    { icon: <Award className="h-6 w-6" />, value: '25+', label: 'Years of Excellence' },
    { icon: <BookOpen className="h-6 w-6" />, value: '50+', label: 'Qualified Teachers' },
    { icon: <Heart className="h-6 w-6" />, value: '100%', label: 'Parent Satisfaction' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-school-blue to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-blue-100">
            Building futures through quality education and character development
          </p>
        </div>
      </section>

      {/* School History */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-title">Our History</h2>
              <p className="text-gray-600 mb-6">
                Little Angels High School was established in 1998 with a vision to provide
                quality education that nurtures both academic excellence and character development.
                What started as a small institution has grown into one of the most respected
                educational institutions in Ongole, Andhra Pradesh.
              </p>
              <p className="text-gray-600 mb-6">
                Over the past 25+ years, we have consistently maintained high academic standards
                while fostering a supportive environment where students can explore their potential,
                develop critical thinking skills, and build strong moral values.
              </p>
              <p className="text-gray-600">
                Our commitment to excellence has been recognized through various awards and
                accolades, making us a preferred choice for parents who seek the best education
                for their children.
              </p>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <img
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9e1?w=800"
                alt="School building"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card">
              <h3 className="section-subtitle text-school-blue">Our Mission</h3>
              <p className="text-gray-600">
                To provide comprehensive education that empowers students with knowledge,
                skills, and values necessary to become responsible global citizens. We strive
                to create an inclusive learning environment that promotes academic excellence,
                creativity, and character development.
              </p>
            </div>
            <div className="card">
              <h3 className="section-subtitle text-school-blue">Our Vision</h3>
              <p className="text-gray-600">
                To be a leading educational institution that shapes future leaders through
                innovative teaching methods, modern facilities, and a commitment to holistic
                development. We envision our students as confident, compassionate, and
                successful individuals who contribute positively to society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <div className="text-center">
                <img
                  src="/principal-photo.png"
                  alt="Principal V M Sajimon"
                  className="w-48 h-48 rounded-full object-cover mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold">V M Sajimon</h3>
                <p className="text-gray-600">Principal & Chairman</p>
              </div>
            </div>
            <div className="lg:col-span-2">
              <h2 className="section-title">Principal's Message</h2>
              <div className="text-gray-600 space-y-4">
                <p>
                  Dear Parents and Students,
                </p>
                <p>
                  Welcome to Little Angels High School! As the Principal, it gives me immense
                  pleasure to lead this wonderful institution that has been shaping young minds
                  for over two decades.
                </p>
                <p>
                  At Little Angels, we believe that every child is unique and has the potential
                  to excel. Our dedicated team of educators works tirelessly to create an
                  environment where students feel safe, valued, and motivated to learn. We focus
                  not only on academic excellence but also on developing essential life skills,
                  character, and values.
                </p>
                <p>
                  Our curriculum is designed to be comprehensive and engaging, incorporating
                  modern teaching methodologies while maintaining traditional values. We encourage
                  creativity, critical thinking, and collaboration among our students.
                </p>
                <p>
                  I invite you to be part of our journey as we continue to provide the best
                  possible education for your children. Together, we can build a brighter future
                  for our students and our community.
                </p>
                <p>
                  Warm regards,<br />
                  V M Sajimon<br />
                  Principal & Chairman, Little Angels High School
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-school-blue text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center text-white">Our Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-2">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage