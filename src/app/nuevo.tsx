import React, { useState } from "react";

import {
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";

import { useRouter } from "expo-router";
import { useLugares } from "@/context/LugaresContext";

export default function Nuevo() {
  // Estados del formulario
  const [nombre, setNombre] = useState<string>("");
  const [ciudad, setCiudad] = useState<string>("");
  const [categoria, setCategoria] = useState<string>("");
  const [descripcion, setDescripcion] = useState<string>("");
  const [imagen, setImagen] = useState<string>("");
  // Utilizar el contexto
  const { agregarLugar } = useLugares();

  // Navegación
  const router = useRouter();

  // Función para guardar el lugar
  const guardar = () => {
    // Validar el nombre
    if (!nombre.trim()) {
      Alert.alert("Atención", "Debe ingresar un nombre.");
      return;
    }

    // Validar la ciudad
    if (!ciudad.trim()) {
      Alert.alert("Atención", "Debe ingresar una ciudad.");
      return;
    }

    // Validar la categoría
    if (!categoria.trim()) {
      Alert.alert("Atención", "Debe ingresar una categoría.");
      return;
    }

    // Validar la descripción
    if (!descripcion.trim()) {
      Alert.alert("Atención", "Debe ingresar una descripción.");
      return;
    }

    // Crear el nuevo lugar
    const nuevoLugar = {
      id: Date.now(),
      nombre: nombre.trim(),
      ciudad: ciudad.trim(),
      categoria: categoria.trim(),
      descripcion: descripcion.trim(),
      imagen: imagen.trim(),
    };

    // Agregar el lugar al contexto
    agregarLugar(nuevoLugar);

    // Mostrar mensaje de éxito
    Alert.alert("Registro exitoso", "El lugar se ha guardado correctamente.", [
      {
        text: "Aceptar",
        onPress: () => router.back(),
      },
    ]);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 100 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.titulo}>REGISTRAR NUEVO LUGAR</Text>

      {/* Campo nombre */}
      <Text style={styles.etiqueta}>Nombre del lugar</Text>
      <TextInput
        style={styles.input}
        placeholder="Escribe el nombre del lugar"
        value={nombre}
        onChangeText={setNombre}
      />

      {/* Campo ciudad */}
      <Text style={styles.etiqueta}>Ciudad</Text>
      <TextInput
        style={styles.input}
        placeholder="Escribe la ciudad"
        value={ciudad}
        onChangeText={setCiudad}
      />

      {/* Campo categoría */}
      <Text style={styles.etiqueta}>Categoría</Text>
      <TextInput
        style={styles.input}
        placeholder="Ejemplo: Naturaleza, Turismo, Playa"
        value={categoria}
        onChangeText={setCategoria}
      />

      {/* Campo descripción */}
      <Text style={styles.etiqueta}>Descripción</Text>
      <TextInput
        style={[styles.input, styles.descripcion]}
        placeholder="Describe el lugar"
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
      />

      {/* Botón guardar */}
      {/* Campo imagen */}
      <Text style={styles.etiqueta}>URL de la imagen (opcional)</Text>

      <TextInput
        style={styles.input}
        placeholder="https://ejemplo.com/imagen.jpg"
        value={imagen}
        onChangeText={setImagen}
        autoCapitalize="none"
        keyboardType="url"
      />
      <TouchableOpacity style={styles.boton} onPress={guardar}>
        <Text style={styles.textoBoton}>GUARDAR</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7FFFD4",
    padding: 20,
    paddingTop: 50,
  },

  titulo: {
    fontSize: 27,
    fontFamily: "cursive",
    fontWeight: "bold",
    textAlign: "center",
    color: "#000000",
    marginBottom: 30,
  },

  etiqueta: {
    fontSize: 19,
    fontFamily: "cursive",
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#5DADE2",
    borderRadius: 12,
    padding: 14,
    fontSize: 17,
    fontStyle: "italic",
    fontWeight: "bold",
    color: "#1565C0",
    marginBottom: 20,
  },

  descripcion: {
    height: 110,
    textAlignVertical: "top",
  },

  boton: {
    backgroundColor: "#D8B4F8",
    padding: 16,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 30,
    elevation: 4,
  },

  textoBoton: {
    color: "#000000",
    fontSize: 20,
    fontFamily: "cursive",
    fontWeight: "bold",
  },
});
