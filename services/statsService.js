export function getTotalPhotos(photos) {
  return photos.length;
}

export function getUniqueLocationsCount(photos) {
  const uniquePlaces = new Set(
    photos
      .map((photo) => `${photo.city || ""}-${photo.country || ""}`.trim())
      .filter((value) => value !== "-")
  );

  return uniquePlaces.size;
}

export function getMostActiveDay(photos) {
  if (!photos.length) return null;

  const counts = {};

  photos.forEach((photo) => {
    const day = photo.takenAt?.slice(0, 10);
    if (!day) return;
    counts[day] = (counts[day] || 0) + 1;
  });

  let maxDay = null;
  let maxCount = 0;

  for (const day in counts) {
    if (counts[day] > maxCount) {
      maxCount = counts[day];
      maxDay = day;
    }
  }

  return {
    day: maxDay,
    count: maxCount,
  };
}

export function getStats(photos) {
  return {
    totalPhotos: getTotalPhotos(photos),
    uniqueLocations: getUniqueLocationsCount(photos),
    mostActiveDay: getMostActiveDay(photos),
  };
}