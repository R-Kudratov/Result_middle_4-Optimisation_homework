import { CharacterCardLayout, Loader } from '../components'
import { useInfiniteScroll } from '../hooks/useInfiniteScroll'
import type { Character } from '../types'
import { API_CONFIG } from '../api'

const Characters = () => {
  const { data, isInitialLoading, isLoading, lasElementRef } =
    useInfiniteScroll<Character>(API_CONFIG.ENDPOINTS.CHARACTERS)

  if (isInitialLoading) {
    return <Loader />
  }

  return (
    <div className='flex flex-wrap justify-center gap-5'>
      {data.map((character, index) => (
        <div
          ref={index === data.length - 1 ? lasElementRef : undefined}
          key={character.id}
        >
          <CharacterCardLayout characterData={character} />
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

export default Characters
