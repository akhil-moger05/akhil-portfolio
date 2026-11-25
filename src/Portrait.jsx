import { profile } from './content'

export function Portrait({ hero = false }) {
  const size = hero ? 320 : 200
  return (
    <img
      className={hero ? 'portrait portrait-hero' : 'portrait'}
      src={profile.photo}
      alt="Akhil, BCA student and developer"
      width={size}
      height={size}
      loading={hero ? 'eager' : 'lazy'}
      fetchPriority={hero ? 'high' : undefined}
      decoding="async"
    />
  )
}
