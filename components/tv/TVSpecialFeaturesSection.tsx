import type { BaseItemDto } from "@jellyfin/sdk/lib/generated-client/models";
import React from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, TVFocusGuideView, View } from "react-native";
import { Text } from "@/components/common/Text";
import { useScaledTVSizes } from "@/constants/TVSizes";
import { useScaledTVTypography } from "@/constants/TVTypography";
import { runtimeTicksToMinutes } from "@/utils/time";
import { TVSpecialFeatureCard } from "./TVSpecialFeatureCard";

export interface TVSpecialFeaturesSectionProps {
  features: BaseItemDto[];
  apiBasePath?: string;
  onFeaturePress: (feature: BaseItemDto) => void;
  /** Setter function for the first feature card ref (for focus guide) */
  firstFeatureRefSetter?: (ref: View | null) => void;
  /** Ref to focus guide destination for upward navigation */
  upwardFocusDestination?: View | null;
  /** Custom horizontal padding (overrides default 80) */
  horizontalPadding?: number;
}

export const TVSpecialFeaturesSection: React.FC<TVSpecialFeaturesSectionProps> =
  React.memo(
    ({
      features,
      apiBasePath,
      onFeaturePress,
      firstFeatureRefSetter,
      upwardFocusDestination,
      horizontalPadding = 80,
    }) => {
      const typography = useScaledTVTypography();
      const sizes = useScaledTVSizes();
      const { t } = useTranslation();

      if (features.length === 0) {
        return null;
      }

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
          {upwardFocusDestination && (
            <TVFocusGuideView
              destinations={[upwardFocusDestination]}
              style={{ height: 1, width: "100%" }}
            />
          )}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
              marginHorizontal: -horizontalPadding,
              overflow: "visible",
            }}
            contentContainerStyle={{
              paddingHorizontal: horizontalPadding,
              paddingVertical: 16,
              gap: sizes.gaps.item,
            }}
          >
            {features.map((feature, index) => (
              <TVSpecialFeatureCard
                key={feature.Id || index}
                ref={index === 0 ? firstFeatureRefSetter : undefined}
                name={feature.Name}
                duration={
                  feature.RunTimeTicks
                    ? runtimeTicksToMinutes(feature.RunTimeTicks)
                    : null
                }
                imageUrl={
                  feature.Id
                    ? `${apiBasePath}/Items/${feature.Id}/Images/Primary?fillWidth=560&quality=90`
                    : null
                }
                onPress={() => onFeaturePress(feature)}
              />
            ))}
          </ScrollView>
        </View>
      );
    },
  );
