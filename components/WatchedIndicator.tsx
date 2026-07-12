import { Ionicons } from "@expo/vector-icons";
import type { BaseItemDto } from "@jellyfin/sdk/lib/generated-client/models";
import type React from "react";
import { Platform, View } from "react-native";

interface Props {
  item: BaseItemDto;
  /** Also treat "Video" items (e.g. special features/extras) as eligible.
   * Off by default so it doesn't affect Home Videos or other Video-typed
   * content shown elsewhere via the same posters. */
  includeVideoType?: boolean;
}

export const WatchedIndicator: React.FC<Props> = ({
  item,
  includeVideoType = false,
}) => {
  const eligibleType =
    item.Type === "Movie" ||
    item.Type === "Episode" ||
    (includeVideoType && item.Type === "Video");

  if (Platform.isTV) {
    // TV: Show white checkmark when watched
    if (item.UserData?.Played && eligibleType) {
      return (
        <View
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            backgroundColor: "rgba(255,255,255,0.9)",
            borderRadius: 14,
            width: 28,
            height: 28,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Ionicons name='checkmark' size={18} color='black' />
        </View>
      );
    }
    return null;
  }

  // Mobile: Show purple triangle for unwatched
  return (
    <>
      {item.UserData?.Played === false && eligibleType && (
        <View className='bg-purple-600 w-8 h-8 absolute -top-4 -right-4 rotate-45' />
      )}
    </>
  );
};
