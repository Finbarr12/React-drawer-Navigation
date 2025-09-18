import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

const DrawerHeader = ({
  title,
  onNotificationPress,
  onProfilePress,
  showNotification = true,
  showProfile = true,
  backgroundColor = "#6366f1",
  textColor = "#ffffff",
}) => {
  const navigation = useNavigation();
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={backgroundColor} />
      <View style={[styles.container, { backgroundColor }]}>
        <View style={styles.content}>
          {/* Left Section - Menu Button */}
          <TouchableOpacity
            style={styles.menuButton}
            activeOpacity={0.7}
            onPress={() => navigation.toggleDrawer()}
          >
            <View style={styles.menuIconContainer}>
              <Ionicons name="menu" size={24} color={textColor} />
            </View>
          </TouchableOpacity>

          {/* Center Section - Title */}
          <View style={styles.titleContainer}>
            <Text
              style={[styles.title, { color: textColor }]}
              numberOfLines={1}
            >
              {title}
            </Text>
          </View>

          {/* Right Section - Action Buttons */}
          <View style={styles.actionsContainer}>
            {showNotification && (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={onNotificationPress}
                activeOpacity={0.7}
              >
                <View style={styles.notificationContainer}>
                  <Ionicons
                    name="notifications-outline"
                    size={22}
                    color={textColor}
                  />
                  <View style={styles.notificationBadge}>
                    <Text style={styles.badgeText}>3</Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}

            {showProfile && (
              <TouchableOpacity
                style={styles.profileButton}
                onPress={onProfilePress}
                activeOpacity={0.7}
              >
                <View
                  style={[styles.profileAvatar, { borderColor: textColor }]}
                >
                  <Ionicons name="person" size={18} color={textColor} />
                </View>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Decorative Elements */}
        <View style={styles.decorativeContainer}>
          <View style={[styles.decorativeCircle, styles.circle1]} />
          <View style={[styles.decorativeCircle, styles.circle2]} />
          <View style={[styles.decorativeCircle, styles.circle3]} />
        </View>
      </View>
    </>
  );
};

export const GradientDrawerHeader = ({
  title,
  onMenuPress,
  onNotificationPress,
  onProfilePress,
}) => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#8b5cf6" />
      <LinearGradient
        colors={["#8b5cf6", "#06b6d4", "#10b981"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientContainer}
      >
        <View style={styles.content}>
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <View style={styles.glassMorphButton}>
              <Ionicons name="menu" size={24} color="#ffffff" />
            </View>
          </TouchableOpacity>

          <View style={styles.titleContainer}>
            <Text style={styles.gradientTitle}>{title}</Text>
            <View style={styles.titleUnderline} />
          </View>

          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={onNotificationPress}
            >
              <View style={styles.glassMorphButton}>
                <Ionicons
                  name="notifications-outline"
                  size={22}
                  color="#ffffff"
                />
                <View style={styles.pulseBadge} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </>
  );
};

export const MinimalistDrawerHeader = ({
  title,
  onMenuPress,
  onSearchPress,
  onMorePress,
}) => {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.minimalistContainer}>
        <View style={styles.content}>
          <TouchableOpacity
            style={styles.minimalistButton}
            onPress={onMenuPress}
          >
            <Ionicons name="menu" size={24} color="#1f2937" />
          </TouchableOpacity>

          <View style={styles.titleContainer}>
            <Text style={styles.minimalistTitle}>{title}</Text>
          </View>

          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.minimalistButton}
              onPress={onSearchPress}
            >
              <Ionicons name="search-outline" size={22} color="#6b7280" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.minimalistButton}
              onPress={onMorePress}
            >
              <Ionicons name="ellipsis-vertical" size={22} color="#6b7280" />
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.minimalistDivider} />
      </View>
    </>
  );
};

export const DarkDrawerHeader = ({
  title,
  onMenuPress,
  onNotificationPress,
  onProfilePress,
}) => {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <View style={styles.darkContainer}>
        <View style={styles.content}>
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <View style={styles.darkMenuButton}>
              <Ionicons name="menu" size={24} color="#f9fafb" />
            </View>
          </TouchableOpacity>

          <View style={styles.titleContainer}>
            <Text style={styles.darkTitle}>{title}</Text>
            <View style={styles.darkAccent} />
          </View>

          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={onNotificationPress}
            >
              <View style={styles.darkActionButton}>
                <Ionicons
                  name="notifications-outline"
                  size={22}
                  color="#f9fafb"
                />
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={onProfilePress}
            >
              <View style={styles.darkProfileButton}>
                <Ionicons name="person" size={18} color="#f9fafb" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Animated background pattern */}
        <View style={styles.darkPattern}>
          {[...Array(6)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.darkDot,
                {
                  left: `${20 + i * 15}%`,
                  top: `${30 + (i % 2) * 40}%`,
                },
              ]}
            />
          ))}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  // Base Header Styles
  container: {
    paddingTop: Platform.OS === "ios" ? 50 : StatusBar.currentHeight || 0,
    paddingBottom: 16,
    paddingHorizontal: 20,
    position: "relative",
    overflow: "hidden",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    height: 56,
    zIndex: 2,
  },
  menuButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  titleContainer: {
    flex: 1,
    marginHorizontal: 16,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    letterSpacing: 0.5,
    textAlign: "center",
  },
  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  actionButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  notificationContainer: {
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    backgroundColor: "#ef4444",
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#ffffff",
  },
  badgeText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },
  profileButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  profileAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
  },
  decorativeContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  decorativeCircle: {
    position: "absolute",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 100,
  },
  circle1: {
    width: 120,
    height: 120,
    top: -40,
    right: -30,
  },
  circle2: {
    width: 80,
    height: 80,
    top: 20,
    left: -20,
  },
  circle3: {
    width: 60,
    height: 60,
    bottom: -10,
    right: 100,
  },

  // Gradient Header Styles
  gradientContainer: {
    paddingTop: Platform.OS === "ios" ? 50 : StatusBar.currentHeight || 0,
    paddingBottom: 16,
    paddingHorizontal: 20,
    elevation: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  glassMorphButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },
  gradientTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: 1,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  titleUnderline: {
    width: 40,
    height: 3,
    backgroundColor: "#ffffff",
    marginTop: 4,
    borderRadius: 2,
    opacity: 0.8,
  },
  pulseBadge: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 12,
    height: 12,
    backgroundColor: "#ef4444",
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#ffffff",
  },

  // Minimalist Header Styles
  minimalistContainer: {
    paddingTop: Platform.OS === "ios" ? 50 : StatusBar.currentHeight || 0,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: "#ffffff",
  },
  minimalistButton: {
    width: 44,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 22,
  },
  minimalistTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
    letterSpacing: 0.3,
  },
  minimalistDivider: {
    height: 1,
    backgroundColor: "#e5e7eb",
    marginTop: 8,
  },

  // Dark Header Styles
  darkContainer: {
    paddingTop: Platform.OS === "ios" ? 50 : StatusBar.currentHeight || 0,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: "#111827",
    position: "relative",
    overflow: "hidden",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  darkMenuButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4b5563",
  },
  darkTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#f9fafb",
    letterSpacing: 0.5,
  },
  darkAccent: {
    width: 30,
    height: 2,
    backgroundColor: "#3b82f6",
    marginTop: 4,
    borderRadius: 1,
  },
  darkActionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#374151",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#4b5563",
  },
  darkProfileButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#1f2937",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#3b82f6",
  },
  darkPattern: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  darkDot: {
    position: "absolute",
    width: 4,
    height: 4,
    backgroundColor: "#374151",
    borderRadius: 2,
    opacity: 0.6,
  },
});

export default DrawerHeader;
