import type { BaseItemDto } from "@jellyfin/sdk/lib/generated-client/models";
import { Image } from "expo-image";
import type React from "react";
import { useTranslation } from "react-i18next";
import { Animated, Pressable, ScrollView, View } from "react-native";
import { Text } from "@/components/common/Text";
import { WatchedIndicator } from "@/components/WatchedIndicator";
import { useScaledTVSizes } from "@/constants/TVSizes";
import { useScaledTVTypography } from "@/constants/TVTypography";
import { scaleSize } from "@/utils/scaleSize";
import { runtimeTicksToMinutes } from "@/utils/time";
import { useTVFocusAnimation } from "./hooks/useTVFocusAnimation";

export interface TVSpecialFeaturesSectionProps {
  features: BaseItemDto[];
  apiBasePath?: string;
  onFeaturePress: (feature: BaseItemDto) => void;
  horizontalPadding?: number;
}

export const TVSpecialFeaturesSection: React.FC<
  TVSpecialFeaturesSectionProps
> = ({ features, apiBasePath, onFeaturePress, horizontalPadding = 80 }) => {
  const typography = useScaledTVTypography();
  const sizes = useScaledTVSizes();
  const { t } = useTranslation();

  if (features.length === 0) return null;

  return (
    <View style={{ marginBottom: 40 }}>
      <Text
        style={{
          fontSize: typography.heading,
          fontWeight: "600",
          color: "#FFFFFF",
          marginBottom: 24,
        }}
      >
        {t("item_card.special_features")}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginHorizontal: -horizontalPadding, overflow: "visible" }}
        contentContainerStyle={{
          paddingHorizontal: horizontalPadding,
          paddingVertical: 16,
          gap: sizes.gaps.item,
        }}
      >
        {features.map((feature) => (
          <FeatureCard
            key={feature.Id}
            feature={feature}
            apiBasePath={apiBasePath}
            onPress={() => onFeaturePress(feature)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const FeatureCard: React.FC<{
  feature: BaseItemDto;
  apiBasePath?: string;
  onPress: () => void;
}> = ({ feature, apiBasePath, onPress }) => {
  const typography = useScaledTVTypography();
  const { focused, handleFocus, handleBlur, animatedStyle } =
    useTVFocusAnimation();
  const imageUrl = feature.Id
    ? `${apiBasePath}/Items/${feature.Id}/Images/Primary?fillWidth=560&quality=90`
    : null;

  return (
    <Pressable onPress={onPress} onFocus={handleFocus} onBlur={handleBlur}>
      <Animated.View style={[animatedStyle, { width: scaleSize(280) }]}>
        <View
          pointerEvents='none'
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
          {imageUrl && (
            <Image
              source={{ uri: imageUrl }}
              style={{ width: "100%", height: "100%" }}
              contentFit='cover'
            />
          )}
          <WatchedIndicator item={feature} includeVideoType />
        </View>
        <Text
          style={{
            fontSize: typography.callout,
            color: focused ? "#fff" : "rgba(255,255,255,0.9)",
          }}
          numberOfLines={1}
        >
          {feature.Name}
        </Text>
        {feature.RunTimeTicks ? (
          <Text
            style={{
              fontSize: typography.callout,
              color: "rgba(255,255,255,0.6)",
            }}
            numberOfLines={1}
          >
            {runtimeTicksToMinutes(feature.RunTimeTicks)}
          </Text>
        ) : null}
      </Animated.View>
    </Pressable>
  );
};
