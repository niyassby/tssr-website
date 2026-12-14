"use client";

import Tilt from 'react-parallax-tilt';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { images } from '@/lib/constants/assets';

const logo = images.brand.logoMark

export default function Hero() {
    const router = useRouter()
    
  return (
    <div className='w-full h-full'>
        <div className='max-w-[85rem] h-full mx-auto px-4 grid md:grid-cols-2 max-md:grid-rows-2 gap-3'>
            <div className='w-full h-full flex flex-col gap-3  md:justify-center order-2 md:order-1'>
                <h1 data-aos="fade-up" className='text-3xl md:text-7xl font-bold max-md:mt-3'>We Build Your <br /> Best Qualities</h1>
                <p data-aos-delay="50" data-aos="fade-up" className='md:text-lg leading-6 max-w-md text-neutral-600'>Take the test of efficiency to learn aptitudes required by a genius and prove you are</p>
                <div data-aos-delay="100" data-aos="fade-up" className='mt-5 inline-flex flex-wrap gap-2 '>
                    <Link href='/contact' className='py-3 px-4 text-white font-medium cursor-pointer hover:bg-[#002385] bg-[#003185] transition-all duration-300'>Get Admission</Link>
                    <button onClick={()=>router.push('/certificate-verification')} className='cursor-pointer  py-3 px-4 text-white font-medium  bg-amber-500 hover:bg-amber-600 transition-all duration-300'>Verify Certificate</button>
                    {/* CTA for training centres (audit #9) */}
                    <Link href='/franchise' className='py-3 px-4 font-medium cursor-pointer border-2 border-[#003185] text-[#003185] hover:bg-[#003185] hover:text-white transition-all duration-300'>Get Franchise</Link>
                </div>
            </div>
            <div className='w-full h-full flex md:items-center max-md:items-end justify-center  order-1 md:order-2 '>
            <Tilt className="w-full "
                perspective={700}
                glareEnable={false}
                scale={1.01}
                trackOnWindow={true}>
                <img className='w-full aspect-square max-w-xl max-[1450px]:max-w-[500px] mt-8 max-sm:w-72' src={logo} alt="TSSR Council emblem" fetchPriority="high" />
            </Tilt>
            </div>
        </div>
    </div>
  )
}
