import { useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  ScrollView,
  Text,
  ActivityIndicator,
  Platform,
  Pressable,
} from "react-native";
import MapView, { Marker, Region } from "react-native-maps";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { SafeAreaView } from "react-native-safe-area-context";
import { SafetyBriefCard } from "@/components/SafetyBriefCard";
import { PanicButton } from "@/components/PanicButton";
import { GlassCard } from "@/components/GlassCard";
import { fetchSafetyBrief, geocodeSearch, SafetyBrief } from "@/lib/safety";
import { sendEmergencyAlert } from "@/lib/contacts";
import { useAuth } from "@/lib/auth";
import { supabase } from "@/lib/supabase";
import { colors, spacing, radius, shadow } from "@/constants/theme";

const DEFAULT_REGION: Region = {
  latitude: 37.8719,
  longitude: -122.2585,
  latitudeDelta: 0.04,
  longitudeDelta: 0.04,
};

const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#0d1117" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#8b949e" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0d1117" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#21262d" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0a1628" }] },
];

function MapFallback() {
  return (
    <LinearGradient colors={["#0f1520", "#0a1628", "#06080c"]} style={StyleSheet.absoluteFill}>
      <View style={styles.mapGrid} />
      <Text style={styles.mapFallbackText}>Map preview · use Expo Go on device for live map</Text>
    </LinearGradient>
  );
}

export default function MapScreen() {
  const { session } = useAuth();
  const mapRef = useRef<MapView>(null);
  const [region, setRegion] = useState<Region>(DEFAULT_REGION);
  const [query, setQuery] = useState("");
  const [currentBrief, setCurrentBrief] = useState<SafetyBrief | null>(null);
  const [destBrief, setDestBrief] = useState<SafetyBrief | null>(null);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [destination, setDestination] = useState<{ lat: number; lng: number } | null>(null);
  const isWeb = Platform.OS === "web";

  const loadBrief = useCallback(async (lat: number, lng: number, label: string) => {
    setCurrentBrief(await fetchSafetyBrief(lat, lng, label));
  }, []);

  useEffect(() => {
    let sub: Location.LocationSubscription | null = null;

    (async () => {
      if (isWeb) {
        await loadBrief(DEFAULT_REGION.latitude, DEFAULT_REGION.longitude, "Berkeley, CA");
        setLoading(false);
        return;
      }

      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setLoading(false);
        await loadBrief(DEFAULT_REGION.latitude, DEFAULT_REGION.longitude, "Berkeley, CA");
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = loc.coords;
      const newRegion = { ...DEFAULT_REGION, latitude, longitude };
      setRegion(newRegion);
      mapRef.current?.animateToRegion(newRegion, 600);
      await loadBrief(latitude, longitude, "Current location");

      sub = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, timeInterval: 45000, distanceInterval: 100 },
        async (pos) => {
          const { latitude: lat, longitude: lng } = pos.coords;
          setRegion((r) => ({ ...r, latitude: lat, longitude: lng }));
          await loadBrief(lat, lng, "Current location");
        }
      );
      setLoading(false);
    })();

    return () => sub?.remove();
  }, [loadBrief, isWeb]);

  const onSearch = async () => {
    if (!query.trim()) return;
    setSearching(true);
    const result = await geocodeSearch(query.trim());
    setSearching(false);
    if (!result) return;
    setDestination({ lat: result.lat, lng: result.lng });
    setDestBrief(await fetchSafetyBrief(result.lat, result.lng, result.label));
    mapRef.current?.animateToRegion(
      { latitude: result.lat, longitude: result.lng, latitudeDelta: 0.04, longitudeDelta: 0.04 },
      800
    );
  };

  const onPanic = async () => {
    let token: string | undefined;
    if (supabase && session) {
      const { data } = await supabase.auth.getSession();
      token = data.session?.access_token;
    }
    return sendEmergencyAlert(region.latitude, region.longitude, {
      token,
      userId: session?.user?.id ?? "demo",
    });
  };

  return (
    <View style={styles.container}>
      {isWeb ? (
        <MapFallback />
      ) : (
        <MapView
          ref={mapRef}
          style={styles.map}
          region={region}
          onRegionChangeComplete={setRegion}
          showsUserLocation
          showsMyLocationButton={false}
          customMapStyle={darkMapStyle}
          userInterfaceStyle="dark"
        >
          {destination && (
            <Marker coordinate={{ latitude: destination.lat, longitude: destination.lng }} title="Destination" />
          )}
        </MapView>
      )}

      <LinearGradient
        colors={["rgba(6,8,12,0.7)", "transparent"]}
        style={styles.topFade}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.topBar} edges={["top"]}>
        <View style={styles.brandRow}>
          <Text style={styles.brand}>
            Life<Text style={styles.brandAccent}>Tap</Text>
          </Text>
          <View style={styles.livePill}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>Live</Text>
          </View>
        </View>

        <GlassCard style={styles.searchCard}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Where are you headed?"
            placeholderTextColor={colors.textDim}
            value={query}
            onChangeText={setQuery}
            onSubmitEditing={onSearch}
            returnKeyType="search"
          />
          <Pressable onPress={onSearch} style={styles.searchBtn}>
            {searching ? (
              <ActivityIndicator size="small" color={colors.accent} />
            ) : (
              <Ionicons name="arrow-forward-circle" size={28} color={colors.accent} />
            )}
          </Pressable>
        </GlassCard>
      </SafeAreaView>

      <View style={styles.sheet}>
        <View style={styles.handle} />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.sheetScroll}>
          {loading ? (
            <ActivityIndicator color={colors.accent} style={{ marginVertical: 20 }} />
          ) : (
            <>
              {currentBrief && <SafetyBriefCard brief={currentBrief} compact variant="current" />}
              {destBrief && <SafetyBriefCard brief={destBrief} variant="destination" />}
            </>
          )}
        </ScrollView>
        <PanicButton onTrigger={onPanic} disabled={loading} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  map: { ...StyleSheet.absoluteFillObject },
  mapGrid: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.08,
    borderWidth: 1,
    borderColor: "#fff",
  },
  mapFallbackText: {
    position: "absolute",
    bottom: "48%",
    alignSelf: "center",
    color: colors.textDim,
    fontSize: 12,
  },
  topFade: { position: "absolute", top: 0, left: 0, right: 0, height: 140 },
  topBar: { paddingHorizontal: spacing.md, gap: spacing.sm },
  brandRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { fontSize: 22, fontWeight: "800", color: colors.text, letterSpacing: -0.5 },
  brandAccent: { color: colors.accent },
  livePill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.tealSoft,
    borderColor: "rgba(45,212,191,0.35)",
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.full,
  },
  liveDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.teal },
  liveText: { color: colors.teal, fontSize: 11, fontWeight: "700" },
  searchCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: Platform.OS === "ios" ? 14 : 10,
    gap: 10,
  },
  searchInput: { flex: 1, color: colors.text, fontSize: 16, fontWeight: "500" },
  searchBtn: { padding: 2 },
  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    maxHeight: "46%",
    backgroundColor: colors.bg,
    borderTopLeftRadius: radius.xl,
    borderTopRightRadius: radius.xl,
    borderTopWidth: 1,
    borderColor: colors.borderLight,
    ...shadow.card,
  },
  handle: {
    alignSelf: "center",
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderLight,
    marginTop: 10,
    marginBottom: 4,
  },
  sheetScroll: { padding: spacing.md, gap: spacing.md, paddingBottom: 4 },
});
