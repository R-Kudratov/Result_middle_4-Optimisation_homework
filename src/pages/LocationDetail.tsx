import { useParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch'
import { BackButton, Loader } from '../components'
import { DetailTextCardLayout } from './components/DetailTextCardLayout'
import type { Location } from '../types'
import { API_CONFIG } from '../api'

const LocationDetail = () => {
  const { id } = useParams<{ id: string }>()
  const [location, isLoading] = useFetch<Location>(
    `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOCATIONS}/${id}`
  )

  if (isLoading) return <Loader />

  return (
    <div>
      {!location ? (
        <p>Локация не найдена</p>
      ) : (
        <DetailTextCardLayout name={location.name} creationDate={location.created}>
          <p>Тип: {location.type}</p>
          <p>Измерение: {location.dimension}</p>
        </DetailTextCardLayout>
      )}
      <BackButton url={'/locations'} text={'Вернуться к списку локаций'} />
    </div>
  )
}

export default LocationDetail
