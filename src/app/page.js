/* eslint-disable @next/next/no-img-element */
"use server";

import LoginButton from "@/components/LoginButton";
import logo from "../../public/logo.png";
import landing from "../../public/landing.png";
import { AiFillFileText, AiFillBulb, AiFillAudio } from "react-icons/ai";
import Footer from "@/components/footer";

export default async function Home() {
  return (
    <main>
      <nav className='h-20'>
        <div className='flex justify-between items-center max-w-267.5 w-full h-full mx-auto gap-6 py-0 px-6'>
          <figure className='max-w-50'>
            <img src={logo.src} className='w-full h-full' alt='' />
          </figure>
          <ul className='flex gap-6'>
            <li className='cursor-pointer hover:text-brand-lightgreen text-brand-navy transition-colors duration-100'>
              Login
            </li>
            <li className='text-brand-navy cursor-not-allowed hidden sm:block'>
              About
            </li>
            <li className='text-brand-navy cursor-not-allowed hidden sm:block'>
              Contact
            </li>
            <li className='text-brand-navy cursor-not-allowed hidden sm:block'>
              Help
            </li>
          </ul>
        </div>
      </nav>
      <section className='py-10 w-full'>
        <div className='max-w-267.5 w-full mx-auto px-6'>
          <div className='w-full flex flex-col md:flex-row items-center justify-between gap-8'>
            <div className='w-full flex flex-col max-w-lg max-md:items-center max-md:text-center'>
              <h1 className='text-2xl text-brand-navy md:text-[40px] font-bold mb-6 leading-tight'>
                Gain more knowledge in less time
              </h1>
              <p className='text-xl font-light text-brand-gray mb-6 leading-normal'>
                Great summaries for busy people, individuals who barely have
                time to read, and even people who don’t like to read.
              </p>
              <LoginButton />
            </div>
            <figure className='w-full hidden md:flex justify-end'>
              <img
                src={landing.src}
                alt='Landing illustration'
                className='w-full h-auto max-w-md object-contain'
              />
            </figure>
          </div>
        </div>
      </section>
      <section id='features'>
        <div className='py-10 w-full'>
          <div className='max-w-267.5 mx-auto px-6'>
            <h2 className='text-2xl md:text-4xl text-brand-navy text-center mb-8 font-bold'>
              Understand books in few minutes
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mb-24'>
              <div className='flex flex-col items-center text-center'>
                <div className='flex justify-center mb-2 text-brand-navy'>
                  <AiFillFileText className='h-12 w-12 md:w-15 md:h-15' />
                </div>
                <h3 className='text-xl md:text-2xl text-brand-navy mb-4 font-medium'>
                  Read or listen
                </h3>
                <p className='text-sm md:text-lg text-brand-gray font-light'>
                  Save time by getting the core ideas from the best books.
                </p>
              </div>
              <div className='flex flex-col items-center text-center'>
                <div className='flex justify-center mb-2 text-brand-navy'>
                  <AiFillBulb className='h-12 w-12 md:w-15 md:h-15' />
                </div>
                <h3 className='text-xl md:text-2xl text-brand-navy mb-4 font-medium'>
                  Find your next read
                </h3>
                <p className='text-sm md:text-lg text-brand-gray font-light'>
                  Explore book lists and personalized recommendations.
                </p>
              </div>
              <div className='flex flex-col items-center text-center'>
                <div className='flex justify-center mb-2 text-brand-navy'>
                  <AiFillAudio className='h-12 w-12 md:w-15 md:h-15' />
                </div>
                <h3 className='text-xl md:text-2xl text-brand-navy mb-4 font-medium'>
                  Briefcasts
                </h3>
                <p className='text-sm md:text-lg text-brand-gray font-light'>
                  Gain valuable insights from briefcasts
                </p>
              </div>
            </div>
            <div className='flex flex-col md:flex-row gap-8 md:gap-20   mb-8 md:mb-24 last:mb-0'>
              <div className='w-full flex flex-col justify-center'>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] mb-4 animate-highlight [animation-delay:0s]'>
                  Enhance your knowledge
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] mb-4 animate-highlight [animation-delay:2s]'>
                  Achieve greater success
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] mb-4 animate-highlight [animation-delay:4s]'>
                  Improve your health
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] mb-4 animate-highlight [animation-delay:6s]'>
                  Develop better parenting skills
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] mb-4 animate-highlight [animation-delay:8s]'>
                  Increase happiness
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] mb-0 animate-highlight [animation-delay:10s]'>
                  Be the best version of yourself!
                </div>
              </div>
              <div className='w-full flex flex-col justify-center gap-6 bg-footer-light py-10 px-6'>
                <div className='gap-4 flex'>
                  <div className='text-brand-blue text-xl font-semibold mt-1'>
                    93%
                  </div>
                  <div className='text-base text-brand-gray md:text-xl font-light'>
                    of Summarist members <b>significantly increase</b> reading
                    frequency.
                  </div>
                </div>
                <div className='gap-4 flex'>
                  <div className='text-brand-blue text-xl font-semibold mt-1'>
                    96%
                  </div>
                  <div className='text-base text-brand-gray md:text-xl font-light'>
                    of Summarist members <b>establish better</b> habits.
                  </div>
                </div>
                <div className='gap-4 flex'>
                  <div className='text-brand-blue text-xl font-semibold mt-1'>
                    90%
                  </div>
                  <div className='text-base text-brand-gray md:text-xl font-light'>
                    have made <b>significant positive</b> change to their lives.
                  </div>
                </div>
              </div>
            </div>
            <div className='flex flex-col-reverse md:flex-row gap-8 md:gap-20   mb-8 md:mb-24 last:mb-0'>
              <div className='w-full flex flex-col justify-center gap-6 bg-footer-light py-10 px-6'>
                <div className='gap-4 flex'>
                  <div className='text-brand-blue text-xl font-semibold mt-1'>
                    91%
                  </div>
                  <div className='text-base text-brand-gray md:text-xl font-light'>
                    of Summarist members <b>report feeling more productive</b>{" "}
                    after incorporating the service into their daily routine.
                  </div>
                </div>
                <div className='gap-4 flex'>
                  <div className='text-brand-blue text-xl font-semibold mt-1'>
                    94%
                  </div>
                  <div className='text-base text-brand-gray md:text-xl font-light'>
                    of Summarist members have <b>noticed an improvement</b> in
                    their overall comprehension and retention of information.
                  </div>
                </div>
                <div className='gap-4 flex'>
                  <div className='text-brand-blue text-xl font-semibold mt-1'>
                    88%
                  </div>
                  <div className='text-base text-brand-gray md:text-xl font-light'>
                    of Summarist members <b>feel more informed</b> about current
                    events and industry trends since using the platform.
                  </div>
                </div>
              </div>
              <div className='w-full flex flex-col justify-center items-start md:items-end gap-4'>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] animate-highlight [animation-delay:0s]'>
                  Expand your learning
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] animate-highlight [animation-delay:2s]'>
                  Accomplish your goals
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] animate-highlight [animation-delay:4s]'>
                  Strengthen your vitality
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] animate-highlight [animation-delay:6s]'>
                  Become a better caregiver
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] animate-highlight [animation-delay:8s]'>
                  Improve your mood
                </div>
                <div className='text-2xl md:text-[32px] font-medium text-[#6b757b] animate-highlight [animation-delay:10s]'>
                  Maximize your abilities
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id='reviews'>
        <div className='py-10 w-full'>
          <div className='max-w-267.5 mx-auto px-6'>
          </div>
        </div>
      </section>
      <section id='numbers'>
        <div className='py-10 w-full'>
          <div className='max-w-267.5 mx-auto px-6'>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
