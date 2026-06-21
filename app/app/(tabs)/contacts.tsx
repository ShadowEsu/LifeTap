import { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "expo-router";
import { useAuth } from "@/lib/auth";
import { addContact, deleteContact, EmergencyContact, getContacts } from "@/lib/contacts";
import { GlassCard } from "@/components/GlassCard";
import { colors, spacing, radius } from "@/constants/theme";

export default function ContactsScreen() {
  const { session, demoMode } = useAuth();
  const userId = session?.user?.id ?? "demo";
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setContacts(await getContacts(userId));
    } catch (e) {
      Alert.alert("Error", e instanceof Error ? e.message : "Failed to load");
    }
    setLoading(false);
  }, [userId]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  return (
    <View style={styles.container}>
      <LinearGradient colors={["#0a0e18", colors.bg]} style={StyleSheet.absoluteFill} />

      <GlassCard style={styles.form}>
        <Text style={styles.formTitle}>Emergency network</Text>
        <Text style={styles.formSub}>These contacts receive LifeTap SMS alerts</Text>
        <TextInput style={styles.input} placeholder="Name" placeholderTextColor={colors.textDim} value={name} onChangeText={setName} />
        <TextInput style={styles.input} placeholder="+1 phone" placeholderTextColor={colors.textDim} keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
        <Pressable
          onPress={async () => {
            if (!name.trim() || !phone.trim()) return;
            try {
              await addContact(userId, name.trim(), phone.trim());
              setName(""); setPhone(""); load();
            } catch (e) {
              Alert.alert("Error", e instanceof Error ? e.message : "Failed");
            }
          }}
        >
          <LinearGradient colors={["#ff6b7a", "#ff4757"]} style={styles.addBtn}>
            <Ionicons name="person-add" size={18} color="#fff" />
            <Text style={styles.addBtnText}>Add contact</Text>
          </LinearGradient>
        </Pressable>
        {demoMode && <Text style={styles.demo}>Demo mode — connect Supabase to save contacts</Text>}
      </GlassCard>

      {loading ? (
        <ActivityIndicator color={colors.accent} style={{ marginTop: 24 }} />
      ) : (
        <FlatList
          data={contacts}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          ListEmptyComponent={<Text style={styles.empty}>No contacts yet — add someone you trust</Text>}
          renderItem={({ item }) => (
            <GlassCard style={styles.card}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.phone}>{item.phone}</Text>
              </View>
              <Pressable onPress={() => Alert.alert("Remove?", item.name, [
                { text: "Cancel", style: "cancel" },
                { text: "Remove", style: "destructive", onPress: async () => { await deleteContact(item.id); load(); } },
              ])}>
                <Ionicons name="trash-outline" size={20} color={colors.textDim} />
              </Pressable>
            </GlassCard>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  form: { margin: spacing.md, padding: spacing.md, gap: spacing.sm },
  formTitle: { color: colors.text, fontSize: 18, fontWeight: "700" },
  formSub: { color: colors.textMuted, fontSize: 13, marginBottom: 4 },
  input: {
    backgroundColor: "rgba(255,255,255,0.04)",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    color: colors.text,
  },
  addBtn: { flexDirection: "row", gap: 8, justifyContent: "center", padding: spacing.md, borderRadius: radius.md, alignItems: "center" },
  addBtnText: { color: "#fff", fontWeight: "700" },
  demo: { color: colors.warn, fontSize: 11, textAlign: "center" },
  list: { padding: spacing.md, paddingTop: 0, gap: spacing.sm },
  card: { flexDirection: "row", alignItems: "center", padding: spacing.md, gap: spacing.md },
  avatar: { width: 44, height: 44, borderRadius: 14, backgroundColor: colors.tealSoft, alignItems: "center", justifyContent: "center" },
  avatarText: { color: colors.teal, fontWeight: "800", fontSize: 18 },
  cardBody: { flex: 1 },
  name: { color: colors.text, fontWeight: "700", fontSize: 16 },
  phone: { color: colors.textMuted, marginTop: 2 },
  empty: { color: colors.textDim, textAlign: "center", padding: spacing.xl },
});
