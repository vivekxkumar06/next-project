"use client"
import Link from "next/link"
import coursesData from "../data/music_courses.json"
import { BackgroundGradient } from "./ui/background-gradient";
interface Course{
       id : number,
            title : string,
            slug : string,
            description:string,
            price : number,
            instructor: string,
            inFeatured : boolean,
}

function Featuredcourses() {
    const featuredcourses =  coursesData.courses.filter((course:Course) => course.inFeatured);
  return (
    <div className="py-12 bg-gray-900">
        <div>
            <div className="text-center">
                <h2 className="text-base  text-teal-600 font-semibold tracking-wide">FEATURED COURSES</h2>
                <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white">Learn with the best</p>
            </div>
        </div>
        <div className="mt-10">
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {featuredcourses.map((course:Course) => (
                <div key = {course.id} className="flex justify-center">
                   <BackgroundGradient
                   className="flex flex-col rounded-[22px] bg-white dark:bg-zinc-900 overflow-hidden h-full max-w-sm"
                   
                   >
<div
  className="p-4 sm:p-6 flex flex-col items-center text-center flex-grow"
>
  {/* Title */}
  <h3 className="text-lg sm:text-xl font-semibold text-black dark:text-neutral-100 mt-4 mb-3 truncate w-full">
    {course.title}
  </h3>

  {/* Description */}
  <p className="text-sm text-neutral-600 dark:text-neutral-300 flex-grow leading-relaxed mb-5">
    {course.description}
  </p>

  {/* Button */}
  <Link
    href={`/courses/${course.slug}`}
    className="px-4 py-2 text-sm font-medium rounded-md bg-black text-white transition-all duration-300 hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200"
  >
    Learn More
  </Link>
</div>
                   </BackgroundGradient>

                </div>
            ))}

           </div>
        </div>
        <div>
<div className="mt-20 text-center">
                <Link href={"/courses"}
                className="px-5 py-3 rounded border border-neutral-600 text-neutral-600 bg-white hover:bg-gray-100 transition duration-200 text-2xl"
                > View all courses</Link>
                </div>
        </div>
        
        </div>
  )
}

export default Featuredcourses