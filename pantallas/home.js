import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";

const URL_RECETAS = "https://dummyjson.com/recipes?limit=5";

export default function Home({ navigation }) {
  const [recetas, setRecetas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  const cargarRecetas = async () => {
    setCargando(true);
    setError(false);
    try {
      const respuesta = await fetch(URL_RECETAS);
      if (!respuesta.ok) {
        throw new Error("Error HTTP " + respuesta.status);
      }
      const datos = await respuesta.json();
      setRecetas(datos.recipes);
    } catch (e) {
      setError(true);
      Alert.alert(
        "Error",
        "No se pudieron cargar las recetas.",
        [
          { text: "Cancelar", style: "cancel" },
          { text: "Reintentar", onPress: cargarRecetas },
        ]
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarRecetas();
  }, []);

  const renderReceta = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("detalles", { receta: item })}
    >
      <Image source={{ uri: item.image }} style={styles.imagen} />
      <Text style={styles.nombre}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recetas</Text>

      {cargando ? (
        <ActivityIndicator size="large" color="#40E0D0" style={{ marginTop: 40 }} />
      ) : error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorTexto}>Ocurrió un problema al cargar la lista.</Text>
          <TouchableOpacity style={styles.boton} onPress={cargarRecetas}>
            <Text style={styles.botonTexto}>Reintentar</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={recetas}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderReceta}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: "#101820" },
  title: { fontSize: 32, fontWeight: "bold", color: "white", marginBottom: 20 },
  card: {
    backgroundColor: "#182533",
    borderRadius: 20,
    marginBottom: 20,
    overflow: "hidden",
  },
  imagen: { width: "100%", height: 180 },
  nombre: { fontSize: 20, fontWeight: "bold", color: "#40E0D0", padding: 15 },
  errorBox: { alignItems: "center", marginTop: 40 },
  errorTexto: { color: "#AAA", fontSize: 16, marginBottom: 15 },
  boton: {
    backgroundColor: "#40E0D0",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 12,
  },
  botonTexto: { color: "#101820", fontWeight: "bold", fontSize: 16 },
});  