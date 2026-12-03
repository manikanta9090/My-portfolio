'use client';

import Image from 'next/image';
import { useState } from 'react';
import { profile } from '@/data/site';

interface Props {
  className?: string;
  sizes?: string;
  priority?: boolean;
  alt?: string;
}

export function ProfileImage({
  className = '',
  sizes = '(max-width: 768px) 96px, 160px',
  priority = false,
  alt = `Portrait of ${profile.name}`,
}: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={`mj-avatar ${className}`.trim()}>
      {failed ? (
        <span className="mj-avatar__fallback" aria-label={alt}>
          {profile.initials}
        </span>
      ) : (
        <Image
          src={profile.photo}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="mj-avatar__image"
          style={{ objectPosition: profile.photoPosition }}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
