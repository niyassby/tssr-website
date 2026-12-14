"use client";

import Slider from 'react-infinite-logo-slider'
import { images } from '@/lib/constants/assets'

export const logos = images.partners

function Logos() {
  return (
    <div className='py-20 max-w-[85rem] mx-auto px-4'>
      <Slider
            width="200px"
            duration={40}
            pauseOnHover={true}
            blurBorders={true}
            blurBorderColor={'#fff'}
            >
            {logos.map((logo, i) =>{
              return (
            <Slider.Slide key={i}>
            <img className='w-28 ' src={logo} alt={`Accreditation partner logo ${i + 1}`} loading="lazy" />
            </Slider.Slide>)
            })}
            
        </Slider>
    </div>
  )
}

export default Logos