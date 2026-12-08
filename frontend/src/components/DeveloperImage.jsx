import { useState } from 'react';
import developerImage from '../assets/developer-workstation.jpg';

export default function DeveloperImage({ profile, priority = false }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const useProfileImage = profile.image && profile.image !== failedUrl;

  return (
    <img
      src={useProfileImage ? profile.image : developerImage}
      alt={useProfileImage ? `Portrait of ${profile.name}` : 'Developer typing at a desktop workstation with warm amber lighting'}
      width="1254"
      height="1254"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      onError={useProfileImage ? () => setFailedUrl(profile.image) : undefined}
    />
  );
}
