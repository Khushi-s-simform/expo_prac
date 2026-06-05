import * as Contacts from "expo-contacts";
import * as Location from "expo-location";
import React, { useState } from "react";
import {
  Button,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

const Contact = () => {
  const [contacts, setContacts] = useState<Contacts.Contact[]>([]);
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );

  const fetchContacts = async () => {
    const { status } = await Contacts.requestPermissionsAsync();

    if (status === "granted") {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers],
      });

      setContacts(data);
    }
  };

  const fetchLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      alert("Location permission denied");
      return;
    }

    const currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation);
  };

  return (
    <ScrollView style={styles.container}>
      <Button title="Fetch Contacts" onPress={fetchContacts} />

      <View style={styles.spacing} />

      <Button title="Get Current Location" onPress={fetchLocation} />

      {location && (
        <View style={styles.locationCard}>
          <Text style={styles.heading}>Current Location</Text>
          <Text>Latitude: {location.coords.latitude}</Text>
          <Text>Longitude: {location.coords.longitude}</Text>
          <Text>Accuracy: {location.coords.accuracy} meters</Text>
          <Text>Altitude: {location.coords.altitude ?? "N/A"}</Text>
        </View>
      )}

      <Text style={styles.heading}>Contacts ({contacts.length})</Text>

      <FlatList
        scrollEnabled={false}
        data={contacts}
        keyExtractor={(item, index) => item.id ?? index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name ?? "No Name"}</Text>

            <Text>Company: {item.company ?? "N/A"}</Text>

            <Text>Job Title: {item.jobTitle ?? "N/A"}</Text>

            {item.phoneNumbers?.map((phone, index) => (
              <Text key={phone.id ?? index}>
                {phone.label}: {phone.number}
              </Text>
            ))}
          </View>
        )}
      />
    </ScrollView>
  );
};

export default Contact;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },
  spacing: {
    height: 12,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 12,
  },
  locationCard: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 10,
    marginTop: 12,
    marginBottom: 12,
  },
  card: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
  },
});
