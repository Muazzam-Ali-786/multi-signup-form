'use client';

import { Box, Skeleton } from '@mui/material';

export default function SkeletonLoader() {
  return (
    <Box sx={{ width: '100%' }}>
      {/* Title skeleton */}
      <Skeleton
        variant="text"
        width="60%"
        height={40}
        sx={{ bgcolor: 'rgba(255,255,255,0.06)', borderRadius: 2, mb: 1 }}
      />
      <Skeleton
        variant="text"
        width="40%"
        height={24}
        sx={{ bgcolor: 'rgba(255,255,255,0.04)', borderRadius: 2, mb: 4 }}
      />

      {/* Field skeletons */}
      {[1, 2, 3, 4].map((i) => (
        <Box key={i} sx={{ mb: 2.5 }}>
          <Skeleton
            variant="rounded"
            height={56}
            sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}
          />
        </Box>
      ))}

      {/* Button skeleton */}
      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
        <Skeleton
          variant="rounded"
          height={48}
          width={120}
          sx={{ bgcolor: 'rgba(255,255,255,0.04)', borderRadius: '12px' }}
        />
        <Skeleton
          variant="rounded"
          height={48}
          sx={{ flex: 1, bgcolor: 'rgba(108,99,255,0.15)', borderRadius: '12px' }}
        />
      </Box>
    </Box>
  );
}
