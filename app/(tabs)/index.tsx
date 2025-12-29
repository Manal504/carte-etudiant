import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function StudentCard() {
  return (
    <View style={styles.container}>
      {/* Header : Logo + Nom de l'école sur la même ligne */}
      <View style={styles.header}>
        <Image
          source={require('../../assets/emsi.png')} // chemin relatif correct
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.schoolName}>EMSI MAARIF</Text>
      </View>

      {/* Informations de l'étudiant */}
      <View style={styles.info}>
        <Text style={styles.label}>
          Nom : <Text style={styles.value}>TENSAOUI</Text>
        </Text>
        <Text style={styles.label}>
          Prénom : <Text style={styles.value}>ALI</Text>
        </Text>
        <Text style={styles.label}>
          Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f7fb',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
  flexDirection: 'row',       // logo et titre sur la même ligne
  alignItems: 'center',       // centré verticalement
  justifyContent: 'center',   // centré horizontalement
  gap: 10,                    // espace entre logo et texte
  marginBottom: 20,           // espace entre header et infos étudiant
},
  logo: {
    width: 100,
    height: 100,
  },
  schoolName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1f2937',
    letterSpacing: 1,
  },
  info: {
    alignItems: 'center',
    gap: 10,                  // espace entre les lignes
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#111827',
    fontWeight: 'bold',
  },
});
