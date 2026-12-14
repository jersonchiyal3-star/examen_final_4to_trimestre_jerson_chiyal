import React from "react";
import { View, Text, Image, ScrollView,TouchableOpacity,StyleSheet,
} from "react-native";

export default function detalles({ route, navigation }) {
  const { receta } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      <TouchableOpacity style={styles.boton} onPress={() => navigation.goBack()}>
        <Text style={styles.botonTexto}>← Volver</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{receta.name}</Text>

      <Image source={{ uri: receta.image }} style={styles.imagen} />

      <View style={styles.card}>
        <Text style={styles.dato}>Dificultad: <Text style={styles.valor}>{receta.difficulty}</Text></Text>
        <Text style={styles.dato}>Tipo de cocina: <Text style={styles.valor}>{receta.cuisine}</Text></Text>
        <Text style={styles.dato}>Preparación: <Text style={styles.valor}>{receta.prepTimeMinutes} min</Text></Text>
        <Text style={styles.dato}>Cocción: <Text style={styles.valor}>{receta.cookTimeMinutes} min</Text></Text>
        <Text style={styles.dato}>Porciones: <Text style={styles.valor}>{receta.servings}</Text></Text>
        <Text style={styles.dato}>Calorías por porción: <Text style={styles.valor}>{receta.caloriesPerServing}</Text></Text>
        <Text style={styles.dato}>Etiquetas: <Text style={styles.valor}>{receta.tags.join(", ")}</Text></Text>
        <Text style={styles.dato}>Tipo de comida: <Text style={styles.valor}>{receta.mealType.join(", ")}</Text></Text>
        <Text style={styles.dato}>Calificación: <Text style={styles.valor}>{receta.rating} ⭐</Text></Text>
        <Text style={styles.dato}>Reseñas: <Text style={styles.valor}>{receta.reviewCount}</Text></Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitulo}>Ingredientes</Text>
        {receta.ingredients.map((ingrediente, index) => (
          <Text key={index} style={styles.item}>• {ingrediente}</Text>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitulo}>Pasos</Text>
        {receta.instructions.map((paso, index) => (
          <Text key={index} style={styles.item}>{index + 1}. {paso}</Text>
        ))}
      </View>

      <TouchableOpacity style={styles.boton} onPress={() => navigation.goBack()}>
        <Text style={styles.botonTexto}>Volver a la lista</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50, backgroundColor: "#101820" },
  title: { fontSize: 28, fontWeight: "bold", color: "white", marginBottom: 15 },
  imagen: { width: "100%", height: 220, borderRadius: 20, marginBottom: 20 },
  card: {
    backgroundColor: "#182533",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
  subtitulo: { fontSize: 22, fontWeight: "bold", color: "#40E0D0", marginBottom: 10 },
  dato: { color: "#AAA", fontSize: 16, marginBottom: 6 },
  valor: { color: "white", fontWeight: "bold" },
  item: { color: "white", fontSize: 15, marginBottom: 6 },
  boton: {
    backgroundColor: "#40E0D0",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  botonTexto: { color: "#101820", fontWeight: "bold", fontSize: 16 },
});