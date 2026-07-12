import { Platform } from "react-native";

// Code-only flags: not exposed as toggles in the app UI. Flip the value
// here and rebuild to enable a feature on additional platforms once it's
// been verified there.

// Special features (extras/featurettes) carousel on the item detail page.
// Verified on Android phone/tablet only so far.
export const SPECIAL_FEATURES_ENABLED =
  Platform.OS === "android" && !Platform.isTV;
