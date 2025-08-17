import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
  Linking,
  Platform,
} from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import type { RootStackParamList } from "../navigation/nav";

// Get screen width (used for image sizing)
const { width } = Dimensions.get("window");

// Define type for route props (so TS knows about params)
type DetailsRouteProp = RouteProp<RootStackParamList, "Details">;

export default function DetailsScreen() {
  // Access route params (passed from InfiniteLaunchList)
  const route = useRoute<DetailsRouteProp>();
  const { launchpadId } = route.params;

  // State: launchpad details data
  const [details, setDetails] = useState<any>(null);
  // State: loading spinner
  const [loading, setLoading] = useState(true);

  /**
   * Fetch launchpad details from SpaceX API
   * Triggered when component mounts or launchpadId changes
   */
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(
          `https://api.spacexdata.com/v4/launchpads/${launchpadId}`
        );
        const data = await res.json();
        setDetails(data);
      } catch (err) {
        console.error("Error fetching launchpad:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [launchpadId]);

  /**
   * Opens the launchpad location in native Maps app
   * - iOS → Apple Maps
   * - Android → Google Maps
   */
  const openInMaps = () => {
    if (!details) return;
    const { latitude, longitude, name } = details;

    const label = encodeURIComponent(name);
    const latLng = `${latitude},${longitude}`;

    const url =
      Platform.OS === "ios"
        ? `http://maps.apple.com/?ll=${latLng}&q=${label}`
        : `https://www.google.com/maps/search/?api=1&query=${latLng}&query_place_id=${label}`;

    Linking.openURL(url);
  };

  // Show loading spinner until API returns data
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="white" />
      </View>
    );
  }

  // Show fallback if no data available
  if (!details) {
    return (
      <View style={styles.center}>
        <Text style={{ color: "white" }}>No details found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Launchpad image (first one if available) */}
      {details.images?.large?.length > 0 && (
        <Image
          source={{ uri: details.images.large[0] }}
          style={styles.image}
        />
      )}

      {/* Info card with details */}
      <View style={styles.infoCard}>
        {/* Launchpad name */}
        <Text style={styles.title}>{details.name}</Text>
        <Text style={styles.subtitle}>{details.full_name}</Text>

        {/* Key facts */}
        <Text style={styles.detailText}>
          📍 {details.locality}, {details.region}
        </Text>
        <Text style={styles.detailText}>🕑 Timezone: {details.timezone}</Text>
        <Text style={styles.detailText}>🚀 Attempts: {details.launch_attempts}</Text>
        <Text style={styles.detailText}>
          ✅ Successes: {details.launch_successes}
        </Text>
        <Text style={styles.detailText}>📌 Status: {details.status}</Text>

        {/* Optional longer description */}
        {details.details ? (
          <Text style={styles.description}>{details.details}</Text>
        ) : null}

        {/* Open in Maps button */}
        <TouchableOpacity style={styles.mapButton} onPress={openInMaps}>
          <Text style={styles.mapButtonText}>🗺 Open in Google Maps</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// ---------------- Styles ----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111",
  },
  image: {
    width: width,
    height: width * 0.6,
    backgroundColor: "#222",
  },
  infoCard: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "white",
  },
  subtitle: {
    fontSize: 16,
    color: "#bbb",
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: "#ccc",
    marginTop: 4,
  },
  description: {
    fontSize: 15,
    color: "#ddd",
    marginTop: 12,
    lineHeight: 22,
  },
  mapButton: {
    marginTop: 16,
    backgroundColor: "#1E90FF",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  mapButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
