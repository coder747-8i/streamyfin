import type { BaseItemDto } from "@jellyfin/sdk/lib/generated-client/models";
import { getUserLibraryApi } from "@jellyfin/sdk/lib/utils/api";
import { useQuery } from "@tanstack/react-query";
import { useAtom } from "jotai";
import type React from "react";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { TouchableOpacity, View, type ViewProps } from "react-native";
import { HorizontalScroll } from "@/components/common/HorizontalScroll";
import { ItemImage } from "@/components/common/ItemImage";
import { Text } from "@/components/common/Text";
import { WatchedIndicator } from "@/components/WatchedIndicator";
import useRouter from "@/hooks/useAppRouter";
import { apiAtom, userAtom } from "@/providers/JellyfinProvider";
import { runtimeTicksToMinutes } from "@/utils/time";

interface Props extends ViewProps {
  itemId?: string | null;
}

export const SpecialFeatures: React.FC<Props> = ({ itemId, ...props }) => {
  const [api] = useAtom(apiAtom);
  const [user] = useAtom(userAtom);
  const { t } = useTranslation();
  const router = useRouter();

  const { data: specialFeatures } = useQuery<BaseItemDto[]>({
    queryKey: ["specialFeatures", itemId],
    queryFn: async () => {
      if (!api || !user?.Id || !itemId) return [];
      const response = await getUserLibraryApi(api).getSpecialFeatures({
        itemId,
        userId: user.Id,
      });
      return response.data || [];
    },
    enabled: !!api && !!user?.Id && !!itemId,
  });

  const playFeature = useCallback(
    (feature: BaseItemDto) => {
      if (!feature.Id) return;
      const queryParams = new URLSearchParams({
        itemId: feature.Id,
        audioIndex: "",
        subtitleIndex: "",
        mediaSourceId: "",
        bitrateValue: "",
        playbackPosition:
          feature.UserData?.PlaybackPositionTicks?.toString() ?? "0",
        offline: "false",
      });
      router.push(`/player/direct-player?${queryParams.toString()}`);
    },
    [router],
  );

  if (!specialFeatures || specialFeatures.length === 0) return null;

  return (
    <View {...props}>
      <Text className='px-4 text-lg font-bold mb-2'>
        {t("item_card.special_features")}
      </Text>
      <HorizontalScroll
        data={specialFeatures}
        height={150}
        keyExtractor={(i, idx) => i.Id?.toString() || idx.toString()}
        renderItem={(feature: BaseItemDto) => (
          <TouchableOpacity
            onPress={() => playFeature(feature)}
            className='flex flex-col w-44'
          >
            <View
              pointerEvents='none'
              className='w-44 aspect-video rounded-lg overflow-hidden border border-neutral-800'
            >
              <ItemImage
                item={feature}
                variant='Primary'
                style={{ width: "100%", height: "100%" }}
                contentFit='cover'
              />
              <WatchedIndicator item={feature} includeVideoType />
            </View>
            <Text className='mt-2' numberOfLines={1}>
              {feature.Name}
            </Text>
            {feature.RunTimeTicks ? (
              <Text className='text-xs opacity-50' numberOfLines={1}>
                {runtimeTicksToMinutes(feature.RunTimeTicks)}
              </Text>
            ) : null}
          </TouchableOpacity>
        )}
      />
    </View>
  );
};
