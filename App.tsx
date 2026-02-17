import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View, Button } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [code, setCode] = useState<string | null>(null);

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, [permission]);

  if (!permission || !permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Kameran käyttöoikeus tarvitaan</Text>
        <Button title="Salli kamera" onPress={requestPermission} />
      </View>
    );
  }

  const handleBarcodeScanned = (result: any) => {
    if (scanned) return;
    setScanned(true);
    setCode(result.data);
  };

  return (
    <View style={styles.container}>
      {!scanned && (
        <CameraView
          style={styles.camera}
          onBarcodeScanned={handleBarcodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ["ean13", "ean8"],
          }}
        />
      )}

      {scanned && (
        <View style={styles.center}>
          <Text style={styles.codeText}>{code}</Text>
          <Button
            title="SCAN AGAIN"
            onPress={() => {
              setScanned(false);
              setCode(null);
            }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  codeText: {
    fontSize: 24,
    marginBottom: 20,
  },
});
