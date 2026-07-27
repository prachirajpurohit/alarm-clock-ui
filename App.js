import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const [alarms, setAlarms] = useState([
    { id: "1", time: "6:30", ampm: "am", label: "Every day", enabled: true },
    { id: "2", time: "7:00", ampm: "am", label: "Every day", enabled: true },
    { id: "3", time: "8:00", ampm: "am", label: "Mon, 27 Jul", enabled: false },
  ]);

  const toggleAlarm = (id) => {
    setAlarms(
      alarms.map((alarm) => {
        if (id === alarm.id) {
          return { ...alarm, enabled: !alarm.enabled };
        }
        return alarm;
      }),
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.headerText}>
            Alarm in 15 {"\n"} hours 22 minutes
          </Text>
          <Text style={styles.subText}>Mon, 27 Jul, 6:30 am</Text>
        </View>

        <View style={styles.iconRow}>
          <TouchableOpacity>
            <Text style={styles.icon}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.icon}>:</Text>
          </TouchableOpacity>
        </View>

        <View style={{ flex: 1 }}>
          <ScrollView style={{ flex: 1 }}>
            {alarms.map((alarm) => (
              <View key={alarm.id} style={styles.alarmItem}>
                <Text style={styles.alarmTime}>
                  {alarm.time}{" "}
                  <Text style={styles.alarmAmPm}>{alarm.ampm}</Text>
                </Text>
                <View style={styles.alarmRight}>
                  <Text style={styles.everyDay}>{alarm.label}</Text>
                  <Switch
                    value={alarm.enabled}
                    onValueChange={() => toggleAlarm(alarm.id)}
                  />
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        <View style={styles.bottombar}>
          <Text style={styles.underlinedText}>Alarm</Text>
          <Text style={styles.tabText}>World Clock</Text>
          <Text style={styles.tabText}>Stopwatch</Text>
          <Text style={styles.tabText}>Timer</Text>
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#000",
  },
  header: {
    alignItems: "center",
    marginTop: 100,
    paddingHorizontal: 30,
  },
  headerText: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "400",
    textAlign: "center",
    lineHeight: 40,
  },
  subText: {
    color: "#aaa",
    fontSize: 14,
    marginTop: 4,
  },
  iconRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    gap: 16,
    marginTop: 48,
    marginBottom: 20,
  },
  icon: {
    color: "#fff",
    fontSize: 24,
  },
  bottombar: {
    // flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 16,
  },
  tabText: {
    color: "#aaa",
  },
  underlinedText: {
    color: "#fff",
    textDecorationLine: "underline",
  },
  alarmItem: {
    backgroundColor: "#1c1c1e",
    borderRadius: 16,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  alarmTime: {
    color: "#fff",
    fontSize: 36,
  },
  alarmAmPm: {
    fontSize: 18,
    color: "#aaa",
  },
  alarmRight: {
    alignItems: "flex-end",
    gap: 6,
  },
  everyDay: {
    color: "#7c7cff",
  },
});
