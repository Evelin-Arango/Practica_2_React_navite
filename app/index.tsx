import { useEffect, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

export default function Page() {
  const [WebLogin, setWebLogin] = useState<any>(null);
  const [showWebLogin, setShowWebLogin] = useState(false);
  const [webRoute, setWebRoute] = useState<string | null>(null);
  const [OtraComp, setOtraComp] = useState<any>(null);

  useEffect(() => {
    if (Platform.OS === "web") {
      // Carga dinámica solo en web para evitar exigir tipos DOM en el build móvil
      import("../src/navigation/screens/WebLogin.web")
        .then((m) => setWebLogin(() => m.default))
        .catch(() => {
          /* no-op */
        });
    }
  }, []);

    if (Platform.OS === "web") {
    if (webRoute === 'otra') {
      if (OtraComp) {
        const Comp = OtraComp
        return <Comp onBack={() => setWebRoute(null)} />
      }
      // iniciar import dinámica y mostrar pantalla de carga
      // @ts-ignore: dynamic import of web-only page (exists at runtime)
      import('../src/pages/Otra.web')
        .then((m) => setOtraComp(() => m.default))
        .catch(() => {})

      return (
        <View style={styles.container}>
          <View style={styles.main}>
            <Text style={styles.title}>Cargando página...</Text>
          </View>
        </View>
      )
    }

    if (showWebLogin) {
      if (WebLogin) {
        const C = WebLogin;
        return <C onBack={() => setShowWebLogin(false)} setView={(r: string) => setWebRoute(r)} />;
      }
    // mostrando pantalla de carga mientras se importa el componente
    return (
      <View style={styles.container}>
        <View style={styles.main}>
          <Text style={styles.title}>Cargando...</Text>
        </View>
      </View>
    );
    }
  }

  const handleOpenWebLogin = async () => {
    if (Platform.OS !== "web") return;
    if (!WebLogin) {
      try {
        const m = await import("../src/navigation/screens/WebLogin.web");
        setWebLogin(() => m.default);
        setShowWebLogin(true);
        return;
      } catch {
        return;
      }
    }
    setShowWebLogin(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.main}>
        <Text style={styles.title}>Hello World</Text>
        <Text style={styles.subtitle}>This is the first page of your app.</Text>

        {Platform.OS === "web" && (
          <Pressable style={styles.webButton} onPress={handleOpenWebLogin}>
            <Text style={styles.webButtonText}>Abrir Login (web)</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 24,
  },
  main: {
    flex: 1,
    justifyContent: "center",
    maxWidth: 960,
    marginHorizontal: "auto",
  },
  title: {
    fontSize: 64,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 36,
    color: "#38434D",
  },
  webButton: {
    marginTop: 24,
    backgroundColor: '#a18cd1',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  webButtonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
  },
});
