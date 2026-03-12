import AsyncStorage from "@react-native-async-storage/async-storage";

const PHOTOS_KEY = "travel_journal_photos";

export async function getAllPhotos() {
  const data = await AsyncStorage.getItem(PHOTOS_KEY);
  return data ? JSON.parse(data) : [];
}

export async function saveAllPhotos(photos) {
  await AsyncStorage.setItem(PHOTOS_KEY, JSON.stringify(photos));
}

export async function addPhoto(photo) {
  const photos = await getAllPhotos();
  const updatedPhotos = [photo, ...photos];
  await saveAllPhotos(updatedPhotos);
  return updatedPhotos;
}

export async function getPhotoById(id) {
  const photos = await getAllPhotos();
  return photos.find((photo) => photo.id === id) || null;
}

export async function deletePhoto(id) {
  const photos = await getAllPhotos();
  const updatedPhotos = photos.filter((photo) => photo.id !== id);
  await saveAllPhotos(updatedPhotos);
  return updatedPhotos;
}

export async function filterPhotos({ date = null, city = null, keyword = null } = {}) {
  const photos = await getAllPhotos();

  return photos.filter((photo) => {
    const matchDate = date
      ? photo.takenAt?.slice(0, 10) === date
      : true;

    const matchCity = city
      ? (photo.city || "").toLowerCase().includes(city.toLowerCase())
      : true;

    const matchKeyword = keyword
      ? (photo.note || "").toLowerCase().includes(keyword.toLowerCase())
      : true;

    return matchDate && matchCity && matchKeyword;
  });
}