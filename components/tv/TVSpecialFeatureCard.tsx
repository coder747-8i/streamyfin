import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React from "react";
import { Animated, Pressable, View } from "react-native";
import { Text } from "@/components/common/Text";
import { useScaledTVTypography } from "@/constants/TVTypography";
import { scaleSize } from "@/utils/scaleSize";
import { useTVFocusAnimation } from "./hooks/useTVFocusAnimation";

export interface TVSpecialFeatureCardProps {
  name?: string | null;
  duration?: string | null;
  imageUrl?: string | null;
  onPress: () => void;
  hasTVPreferredFocus?: boolean;
}

export const TVSpecialFeatureCard = React.forwardRef<
  View,
  TVSpecialFeatureCardProps
>(({ name, duration, imageUrl, onPress, hasTVPreferredFocus }, ref) => {
  const typography = useScaledTVTypography();
  const { focused, handleFocus, handleBlur, animatedStyle } =
    useTVFocusAnimation();

  return (
    <Pressable
      ref={ref}
      onPress={onPress}
      onFocus={handleFocus}
      onBlur={handleBlur}
      hasTVPreferredFocus={hasTVPreferredFocus}
    >
      <Animated.View
        style={[
          animatedStyle,
          {
            width: scaleSize(280),
            shadowColor: "#fff",
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: focused ? 0.5 : 0,
            shadowRadius: focused ? scaleSize(16) : 0,
          },
        ]}
      >
        <View
          style={{
            width: "100%",
            aspectRatio: 16 / 9,
            borderRadius: scaleSize(8),
            overflow: "hidden",
            backgroundColor: "rgba(255,255,255,0.1)",
            marginBottom: scaleSize(10),
            borderWidth: scaleSize(2),
            borderColor: focused ? "#FFFFFF" : "transparent",
          }}
        >
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={{ width: "100%", height: "100%" }}
              contentFit='cover'
            />
          ) : (
            <View
              style={{
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Ionicons
                name='film'
                size={scaleSize(40)}
                color='rgba(255,255,255,0.4)'
              />
            </View>
          )}
        </View>

        <Text
          style={{
            fontSize: typography.callout,
            fontWeight: "500",
            color: focused ? "#fff" : "rgba(255,255,255,0.9)",
          }}
          numberOfLines={1}
        >
          {name}
        </Text>

        {duration && (
          <Text
            style={{
              fontSize: typography.callout,
              color: focused
                ? "rgba(255,255,255,0.8)"
                : "rgba(255,255,255,0.5)",
            }}
            numberOfLines={1}
          >
            {duration}
          </Text>
        )}
      </Animated.View>
    </Pressable>
  );
});
