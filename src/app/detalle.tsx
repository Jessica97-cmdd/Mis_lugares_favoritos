import React from "react";
import { useLocalSearchParams } from "expo-router";
import { useLugares } from "@/context/LugaresContext";
import { View, Text, StyleSheet, Image } from "react-native";

export default function Detalle() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { lugares } = useLugares();

  const lugar = lugares.find((item) => item.id.toString() === id);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>DETALLE DEL LUGAR</Text>
      {lugar ? (
        <View style={styles.tarjeta}>
          <Text style={styles.nombre}>{lugar.nombre}</Text>
          {lugar.imagen ? (
            <Image
              source={{ uri: lugar.imagen }}
              style={styles.imagenLugar}
              resizeMode="cover"
            />
          ) : null}

          <Text style={styles.texto}>Ciudad: {lugar.ciudad}</Text>

          <Text style={styles.texto}>Categoría: {lugar.categoria}</Text>

          <Text style={styles.texto}>Descripción: {lugar.descripcion}</Text>
        </View>
      ) : (
        <Text style={styles.texto}>No se encontró el lugar seleccionado.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#87CEFA",
    padding: 20,
    paddingTop: 60,
  },

  titulo: {
    fontSize: 28,
    fontFamily: "cursive",
    fontWeight: "bold",
    textAlign: "center",
    color: "#000000",
    marginBottom: 25,
  },

  tarjeta: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    elevation: 5,
    marginTop: 20,
  },

  nombre: {
    fontSize: 25,
    fontWeight: "bold",
    fontStyle: "italic",
    color: "#000000",
    marginBottom: 15,
  },

  texto: {
    fontSize: 18,
    fontWeight: "bold",
    fontStyle: "italic",
    color: "#000000",
    marginBottom: 12,
    lineHeight: 28,
  },
  imagenLugar: {
    width: "100%",
    height: 220,
    borderRadius: 10,
    marginBottom: 15,
  },
});
