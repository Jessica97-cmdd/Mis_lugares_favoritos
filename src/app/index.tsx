import React from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { useLugares } from "@/context/LugaresContext";
import { useRouter } from "expo-router";
export default function Index() {
  const { lugares, eliminarLugar } = useLugares();
  const router = useRouter();
  const confirmarEliminar = (id: number) => {
    Alert.alert(
      "Confirmar eliminación",
      "¿Está seguro de que desea eliminar este lugar?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: () => eliminarLugar(id),
        },
      ],
    );
  };
  return (
    <View style={styles.container}>
      {/* Encabezado */}
      <Text style={styles.titulo}>MIS LUGARES FAVORITOS</Text>
      <TouchableOpacity
        style={styles.boton}
        onPress={() => router.push("/nuevo")}
      >
        <Text style={styles.textoBoton}>AGREGAR LUGAR</Text>
      </TouchableOpacity>
      {/* Lista de lugares */}
      <FlatList
        data={lugares}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.tarjeta}>
            <Text style={styles.nombre}>{item.nombre}</Text>
            {item.imagen ? (
              <Image
                source={{ uri: item.imagen }}
                style={styles.imagenLugar}
                resizeMode="cover"
              />
            ) : null}
            <Text style={styles.texto}>Ciudad: {item.ciudad}</Text>

            <Text style={styles.texto}>Categoría: {item.categoria}</Text>
            <TouchableOpacity
              style={styles.botonDetalle}
              onPress={() =>
                router.push({
                  pathname: "/detalle",
                  params: { id: item.id.toString() },
                })
              }
            >
              <Text style={styles.textoBoton}>VER DETALLE</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.botonEliminar}
              onPress={() => confirmarEliminar(item.id)}
            >
              <Text style={styles.textoBoton}>ELIMINAR</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

// Estilos de la pantalla
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#40E0D0",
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
    padding: 18,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 3,
  },

  nombre: {
    fontSize: 22,
    fontWeight: "bold",
    fontStyle: "italic",
    color: "#000000",
    marginBottom: 8,
  },

  texto: {
    fontSize: 17,
    fontWeight: "bold",
    fontStyle: "italic",
    color: "#000000",
    marginBottom: 8,
  },
  boton: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
    elevation: 4,
  },

  textoBoton: {
    color: "#000000",
    fontSize: 18,
    fontFamily: "cursive",
    fontWeight: "bold",
  },
  botonDetalle: {
    backgroundColor: "#FFF3B0",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
    elevation: 3,
  },
  botonEliminar: {
    backgroundColor: "#FFB3B3",
    padding: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    elevation: 3,
  },
  imagenLugar: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 12,
  },
});
