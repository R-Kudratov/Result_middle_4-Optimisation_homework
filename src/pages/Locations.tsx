import { LocationCardLayout, Loader } from '../components'
import { useInfiniteScroll } from '../hooks/useInfiniteScroll'
import type { Location } from '../types'
import { API_CONFIG } from '../api'

const Locations = () => {
  const { data, isInitialLoading, isLoading, lasElementRef } =
    useInfiniteScroll<Location>(API_CONFIG.ENDPOINTS.LOCATIONS)

  if (isInitialLoading) {
    return <Loader />
  }

  return (
    <div className='flex flex-wrap justify-center gap-5'>
      {data.map((location, index) => (
        <div
          ref={index === data.length - 1 ? lasElementRef : undefined}
          key={location.id}
        >
          <LocationCardLayout locationData={location} />
        </div>
      ))}
      {isLoading && (
        <div className='w-full relative py-6'>
          <Loader />
        </div>
      )}
    </div>
  )
}

export default Locations
