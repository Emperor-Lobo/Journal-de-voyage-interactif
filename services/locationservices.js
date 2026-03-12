import * as Location from "expo-location";

export async function getCurrentLocation() {
  const { status } = await Location.requestForegroundPermissionsAsync();

  if (status !== "granted") {
    throw new Error("Permission refusée");
  }

  const position = await Location.getCurrentPositionAsync({});

  return {
    latitude: position.coords.latitude,
    longitude: position.coords.longitude
  };
}

export async function getAddress(latitude, longitude) {
  const result = await Location.reverseGeocodeAsync({
    latitude,
    longitude
  });

  if (result.length > 0) {
    const place = result[0];

    return `${place.name || ""} ${place.city || ""} ${place.country || ""}`.trim();
  }

  return "Adresse inconnue";
}