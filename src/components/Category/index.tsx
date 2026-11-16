import { colors } from "@/styles/colors";
import { MaterialIcons } from "@react-native-vector-icons/material-icons";
import { Pressable, PressableProps, Text } from "react-native";
import { styles } from "./styles";

type Props = PressableProps & {
  name: string;
  icon: React.ComponentProps<typeof MaterialIcons>["name"];
};

export function Category({ name, icon, ...rest }: Props) {
  return (
    <Pressable style={styles.container} {...rest}>
      <MaterialIcons name={icon} size={16} color={colors.gray[400]} />
      <Text style={styles.name}>{name}</Text>
    </Pressable>
  );
}
