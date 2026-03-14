import React from "react";
import {
  Text,
  Pressable,
  StyleSheet,
  PressableProps,
  ViewStyle,
  TextStyle,
} from "react-native";
import { COLORS, FONTS, SPACING } from "@/theme";
import Icon from "react-native-vector-icons/Ionicons";

interface Props extends PressableProps {
  text?: string;
  onPress?: () => void;
  icon?: string;
  iconStyle?: TextStyle;
  btnStyle?: ViewStyle;
  textStyle?: TextStyle;
}

const ButtonWT: React.FC<Props> = ({
  text,
  icon,
  onPress,
  iconStyle,
  btnStyle,
  textStyle,
  ...props
}) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
        btnStyle,
      ]}
      {...props}
    >
      {icon && (
        <Icon name={icon} size={25} style={[styles.icon, iconStyle as any]} />
      )}
      {text && <Text style={[styles.buttonText, textStyle]}>{text}</Text>}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    padding: SPACING.m,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: SPACING.m,
    gap: SPACING.s,
  },
  buttonPressed: {
    backgroundColor: COLORS.secondary,
  },
  icon: {
    color: COLORS.white,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: FONTS.size.m,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default ButtonWT;
