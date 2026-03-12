import React, { useState } from 'react';
import { View, Text, Button, ScrollView, StyleSheet } from 'react-native';

import CalendarScreen from './screens/CalendarScreen';
import ProfileScreen from './screens/profileScreen';

import { getCurrentLocation, getAddress } from './services/locationservices';
import {
  addPhoto,
  getAllPhotos,
  deletePhoto,
  filterPhotos,
} from './services/photoservices';
import { getStats } from './services/statsService';

export default function App() {
  const [showCalendar, setShowCalendar] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [address, setAddress] = useState('');
  const [photos, setPhotos] = useState([]);
  const [stats, setStats] = useState(null);
  const [message, setMessage] = useState('');

  const testLocation = async () => {
    try {
      const coords = await getCurrentLocation();
      const result = await getAddress(coords.latitude, coords.longitude);

      setAddress(
        `Lat: ${coords.latitude}\nLon: ${coords.longitude}\nAdresse: ${
          result?.formatted || result || 'Adresse inconnue'
        }`
      );
      setMessage('Location service OK');
    } catch (error) {
      setMessage(`Erreur location: ${error.message}`);
    }
  };

  const testAddPhoto = async () => {
    try {
      const fakePhoto = {
        id: Date.now().toString(),
        uri: 'file://photo-test.jpg',
        takenAt: new Date().toISOString(),
        city: 'Paris',
        country: 'France',
        note: 'Photo de test',
      };

      const created = await addPhoto(fakePhoto);
      setMessage('Photo ajoutée');
      console.log('Photo créée :', created);
    } catch (error) {
      setMessage(`Erreur addPhoto: ${error.message}`);
    }
  };

  const testGetAllPhotos = async () => {
    try {
      const all = await getAllPhotos();
      setPhotos(all);
      setMessage(`Photos récupérées: ${all.length}`);
    } catch (error) {
      setMessage(`Erreur getAllPhotos: ${error.message}`);
    }
  };

  const testDeleteFirstPhoto = async () => {
    try {
      const all = await getAllPhotos();

      if (all.length === 0) {
        setMessage('Aucune photo à supprimer');
        return;
      }

      await deletePhoto(all[0].id);

      const refreshed = await getAllPhotos();
      setPhotos(refreshed);
      setMessage('Première photo supprimée');
    } catch (error) {
      setMessage(`Erreur deletePhoto: ${error.message}`);
    }
  };

  const testFilterPhotos = async () => {
    try {
      const filtered = await filterPhotos({ city: 'Paris' });
      setPhotos(filtered);
      setMessage(`Photos filtrées: ${filtered.length}`);
    } catch (error) {
      setMessage(`Erreur filterPhotos: ${error.message}`);
    }
  };

  const testStats = async () => {
    try {
      const all = await getAllPhotos();
      const result = getStats(all);
      setStats(result);
      setMessage('Stats calculées');
    } catch (error) {
      setMessage(`Erreur stats: ${error.message}`);
    }
  };

  if (showCalendar) {
    return (
      <View style={{ flex: 1 }}>
        <View style={styles.topBar}>
          <Button title="Retour aux tests" onPress={() => setShowCalendar(false)} />
        </View>
        <CalendarScreen />
      </View>
    );
  }

  if (showProfile) {
    return (
      <View style={{ flex: 1 }}>
        <View style={styles.topBar}>
          <Button title="Retour aux tests" onPress={() => setShowProfile(false)} />
        </View>
        <ProfileScreen />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Test des services</Text>

      <Button title="Tester locationService" onPress={testLocation} />
      <View style={styles.space} />

      <Button title="Calendrier" onPress={() => setShowCalendar(true)} />
      <View style={styles.space} />

      <Button title="Profil" onPress={() => setShowProfile(true)} />
      <View style={styles.space} />

      <Button title="Ajouter une photo test" onPress={testAddPhoto} />
      <View style={styles.space} />

      <Button title="Lire toutes les photos" onPress={testGetAllPhotos} />
      <View style={styles.space} />

      <Button title="Filtrer photos (Paris)" onPress={testFilterPhotos} />
      <View style={styles.space} />

      <Button title="Supprimer la première photo" onPress={testDeleteFirstPhoto} />
      <View style={styles.space} />

      <Button title="Calculer les stats" onPress={testStats} />
      <View style={styles.space} />

      <Text style={styles.section}>Message</Text>
      <Text>{message}</Text>

      <Text style={styles.section}>Adresse / Position</Text>
      <Text>{address}</Text>

      <Text style={styles.section}>Photos</Text>
      <Text>{JSON.stringify(photos, null, 2)}</Text>

      <Text style={styles.section}>Stats</Text>
      <Text>{JSON.stringify(stats, null, 2)}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 60,
  },
  topBar: {
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },
  space: {
    height: 12,
  },
});