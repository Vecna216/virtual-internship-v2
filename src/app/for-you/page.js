import Searchbar from '@/components/searchbar'
import SelectedBook from '@/components/SelectedBook'
import React from 'react'
import RecommendedBooks from '@/components/RecomendedBooks'
import SuggestedBooks from '@/components/SuggestedBooks'

const page = () => {
  return (
    <div className='relative flex flex-col ml-0 w-full md:ml-50 md:w-[calc(100%-200px)] transition-all duration-300'>
      <Searchbar />
      <div className='max-w-267.5 w-full my-0 mx-auto py-0 px-6'>
        <div className='py-10 px-0 w-full'>
          <div>
            <div className='text-[22px] font-bold text-brand-navy mb-4'>Selected just for you</div>
            <SelectedBook />
            <div>
              <div className='text-[22px] font-bold text-brand-navy mb-4'>Recommended For You</div>
              <div className='font-light text-brand-gray mb-4'>We think you&apos;ll like these</div>
              <div className='flex overflow-x-auto gap-4 snap-x snap-mandatory mb-8 '>
                <RecommendedBooks />
              </div>
            </div>
            <div>
              <div className='text-[22px] font-bold text-brand-navy mb-4'>Suggested Books</div>
              <div className='font-light text-brand-gray mb-4'>Browse those books</div>
              <div className='flex overflow-x-auto gap-4 snap-x snap-mandatory mb-8 '>
                <SuggestedBooks />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page



