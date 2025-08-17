import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
  Dimensions,
  TouchableOpacity,
  Linking,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../navigation/nav";

const { width } = Dimensions.get("window");
const PAGE_SIZE = 10;

const InfiniteLaunchList = () => {
  const [launches, setLaunches] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const fetchLaunches = async (pageNumber = 1, isRefresh = false) => {
    try {
      setLoading(true);
      const response = await fetch("https://api.spacexdata.com/v5/launches");
      const data = await response.json();

      const start = (pageNumber - 1) * PAGE_SIZE;
      const end = start + PAGE_SIZE;
      const pageData = data.slice(start, end);

      if (isRefresh) {
        setLaunches(pageData);
      } else {
        setLaunches((prev) => [...prev, ...pageData]);
      }

      setHasMore(end < data.length);
      setPage(pageNumber);
    } catch (error) {
      console.error("Error fetching launches:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLaunches();
  }, []);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      fetchLaunches(page + 1);
    }
  };

  const handleRefresh = () => {
    setRefreshing(true);
    fetchLaunches(1, true);
  };

  const getLaunchImage = (item: any) => {
    if (item.links?.flickr?.original?.length > 0) {
      return item.links.flickr.original[0];
    }
    if (item.links?.youtube_id) {
      return `https://img.youtube.com/vi/${item.links.youtube_id}/hqdefault.jpg`;
    }
    return item.links?.patch?.large;
  };

  const renderItem = ({ item }: { item: any }) => {
    const launchImage = getLaunchImage(item);

    return (
      <View style={styles.card}>
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() =>
            item.links?.webcast && Linking.openURL(item.links.webcast)
          }
        >
          {launchImage ? (
            <Image source={{ uri: launchImage }} style={styles.image} />
          ) : (
            <View style={styles.noImage}>
              <Text style={{ color: "#999" }}>🚀 No Image Available</Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            navigation.navigate("Details", { launchpadId: item.launchpad })
          }
        >
          <View style={styles.infoContainer}>
            <Text style={styles.title}>{item.name}</Text>

            <Text
              style={[
                styles.status,
                { color: item.success ? "#4CAF50" : "#FF5252" },
              ]}
            >
              {item.success ? "✅ Success" : "❌ Failed"}
            </Text>

            <Text style={styles.date}>
              {new Date(item.date_utc).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </Text>

            {item.details ? (
              <Text numberOfLines={3} style={styles.details}>
                {item.details}
              </Text>
            ) : (
              <Text style={styles.details}>No description available.</Text>
            )}
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <FlatList
      data={launches}
      keyExtractor={(item, index) => item.id + index}
      renderItem={renderItem}
      onEndReached={handleLoadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        loading ? <ActivityIndicator size="large" color="white" /> : null
      }
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
      }
      contentContainerStyle={{ paddingBottom: 40, paddingTop: 10 }}
    />
  );
};

export default InfiniteLaunchList;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1c1c1c",
    marginHorizontal: 12,
    marginBottom: 16,
    borderRadius: 14,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  image: {
    width: width - 24,
    height: width * 0.6,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  noImage: {
    width: width - 24,
    height: width * 0.6,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#333",
  },
  infoContainer: {
    padding: 14,
  },
  title: {
    fontSize: 20,
    color: "white",
    fontWeight: "700",
    marginBottom: 4,
  },
  status: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
  },
  date: {
    fontSize: 14,
    color: "#bbb",
    marginBottom: 6,
  },
  details: {
    fontSize: 14,
    color: "#ccc",
    lineHeight: 20,
  },
});
