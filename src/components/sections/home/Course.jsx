import { TiStar, TiStarHalf } from 'react-icons/ti'
import { Button } from '@/components/ui/button'
import { documents, images } from '@/lib/constants/assets'

const img1 = images.courses.teachersTraining
const img2 = images.courses.humanResources
const img3 = images.courses.skillDevelopment
const img4 = images.courses.paramedical
const img5 = images.courses.ayurveda
const img6 = images.courses.management
const pdf = documents.tssrCourses

export const courseList = [
    {
      imgUrl: img1,
      title: 'Teachers Training Course',
      description: 'Learn modern teaching methodologies, classroom management, and curriculum planning to become a certified educator.',
    },
    {
      imgUrl: img2,
      title: 'Human Resources Development',
      description: 'Develop essential HR skills including recruitment, employee management, training, and labor law fundamentals.',
    },
    {
      imgUrl: img4,
      title: 'PARAMEDICAL / HEALTH RELATED COURSES',
      description: 'Build practical healthcare skills for paramedical and allied health careers in hospitals, clinics and laboratories.',
    },
    {
      imgUrl: img3,
      title: 'SKILL DEVELOPMENT COURSES',
      description: 'Gain hands-on experience in various technical trades and vocational skills for industry-ready employment.',
    },
    {
      imgUrl: img5,
      title: 'AYURVEDHA COURSES',
      description: 'Explore natural healing techniques based on ancient Ayurveda and Siddha systems for wellness and therapy.',
    },
    {
      imgUrl: img6,
      title: 'MANAGEMENT COURSES',
      description: 'Learn business administration, office management, accounting and leadership skills for careers in any organisation.',
    },
  ];
  
export default function Course() {
  return (
    <div><div className='w-full min-h-screen py-20 flex items-center justify-center bg-[#fff9f1]'>
    <div className='mx-auto max-w-[85rem] px-4 '>
        <div data-aos="fade-up" className='text-center space-y-1'>
            <p className='text-lg'>Featured Courses</p>
            <h2 className='text-3xl md:text-4xl font-bold'>Pick A Course To Get Started</h2>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-14'>
            {courseList.map((item, i)=>{
                return (
                    <div key={i} data-aos="fade-up" className='w-full p-3 shadow-lg bg-white border group rounded-xl   overflow-hidden'>
                        <div className='w-full h-60 overflow-hidden rounded-lg'>

                        <img src={item.imgUrl} className='w-full h-full object-cover group-hover:scale-105 transition-all duration-300' alt={item.title} />
                        </div>
                        <div className='py-6 px-2'>
                            <div className='flex mt-2 items-center text-theme-500'>
                                <TiStar size={20} /><TiStar size={20} /><TiStar size={20} /><TiStar size={20} /> <TiStarHalf size={20}/>
                            </div>
                            <h2 className='text-2xl font-bold group-hover:text-blue-900 transition-all capitalize'>{item.title?.toLocaleLowerCase()}</h2>
                            <p className='text-sm mt-2 text-neutral-600'>{item.description}</p>
                            <Button asChild size='sm' className='text-sm font-medium hover:underline mt-2 bg-theme-500 hover:bg-theme-600'>
                              {/* Opens the full course list (PDF); the label names the course for screen readers. */}
                              <a href={pdf} target='_blank' rel='noopener noreferrer' aria-label={`Read more about ${item.title.toLowerCase()} (course list PDF, opens in a new tab)`}>Readmore</a>
                            </Button>
                        </div>
                       
                    </div>
                )
            })}
        </div>
        <div className='mt-12 flex justify-center'>
          <Button asChild data-aos="fade-up" className='bg-theme-500 hover:bg-theme-600'>
            <a href={pdf} target='_blank' rel='noopener noreferrer'>Browse All Categories</a>
          </Button>
        </div>
    </div>
</div></div>
  )
}
