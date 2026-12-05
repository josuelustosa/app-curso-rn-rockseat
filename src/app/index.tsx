import { MaterialIcons } from "@react-native-vector-icons/material-icons";
import {
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { colors } from "@/styles/colors";

import { CategoryList } from "@/components/CategoryList";
import { Link } from "@/components/Link";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require("@/assets/logo.png")} style={styles.logo} />
        <TouchableOpacity>
          <MaterialIcons name="add" size={32} color={colors.green[300]} />
        </TouchableOpacity>
      </View>

      <CategoryList />

      <FlatList
        data={["1", "2", "3", "4", "5"]}
        keyExtractor={(item) => item}
        renderItem={() => (
          <Link
            name="Josué Lustosa - Bio"
            url="https://links-josue-lustosa.vercel.app/"
            onDetails={() => console.log("Clicou!")}
          />
        )}
        style={styles.links}
        contentContainerStyle={styles.linksContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 62,
  },

  title: {
    color: colors.green[900],
    fontSize: 20,
  },

  header: {
    paddingHorizontal: 24,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },

  logo: {
    width: 32,
    height: 38,
  },

  links: {
    borderTopWidth: 1,
    borderTopColor: colors.gray[600],
  },

  linksContent: {
    gap: 20,
    padding: 24,
    paddingBottom: 100,
  },
});
