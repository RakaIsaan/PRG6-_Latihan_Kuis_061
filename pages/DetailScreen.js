import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const item = route.params?.item;
  const isEdit = !!item;

  const API = 'http://10.1.17.119:8080/api/phonebooks';

  const [firstName, setFirstName] = useState(item?.firstName || '');
  const [lastName, setLastName] = useState(item?.lastName || '');
  const [birthDate, setBirthDate] = useState(item?.birthDate || '');
  const [phoneNumber, setPhoneNumber] = useState(item?.phoneNumber || '');
  const [status, setStatus] = useState(item?.status?.toString() || '');
  const [address, setAddress] = useState(item?.address || '');

  // ✅ STATUS NORMALIZER (FIX UTAMA)
  const normalizeStatus = (value) => {
    const v = (value || '').trim().toLowerCase();

    if (v === 'marriage' || v === 'm' || v === '1') return "1";
    if (v === 'single' || v === 's' || v === '2') return "2";

    return null;
  };

  // ✅ SAVE DATA (FIX LOGIC)
  const saveData = () => {
    const finalStatus = normalizeStatus(status);

    if (!firstName || !phoneNumber) {
      Alert.alert('Peringatan', 'First Name dan Phone Number wajib diisi!');
      return;
    }

    if (!finalStatus) {
      Alert.alert('Error', 'Status harus 1/2 atau Marriage/Single');
      return;
    }

    const method = isEdit ? 'PUT' : 'POST';
    const url = isEdit ? `${API}/${item.idContact}` : `${API}`;

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName,
        lastName,
        birthDate,
        phoneNumber,
        status: finalStatus, 
        address,
      }),
    })
      .then(() => navigation.goBack())
      .catch((err) => {
        console.log(err);
        Alert.alert('Error', 'Gagal menyimpan data');
      });
  };

  const deleteData = async () => {
  try {
    if (!item?.idContact) {
      Alert.alert('Error', 'ID tidak ditemukan');
      return;
    }

    const url = `${API}/${item.idContact}`;
    const text = await response.text();
    if (!response.ok) {
      Alert.alert("Gagal", text || "Delete gagal");
      return;
    }

    Alert.alert("Success", text || "Deleted Successfully");
    navigation.goBack();

  } catch (error) {
    console.log("DELETE ERROR:", error);
    Alert.alert('Error', 'Gagal menghapus data');
  }
};

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">

        <Text style={styles.label}>First Name</Text>
        <TextInput
          style={styles.input}
          placeholder='First Name'
          value={firstName}
          onChangeText={setFirstName}
        />

        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={styles.input}
            placeholder='Last Name'
          value={lastName}
          onChangeText={setLastName}
        />

        <Text style={styles.label}>Birth Date</Text>
        <TextInput
          style={styles.input}
          placeholder='YYYY-MM-DD'
          value={birthDate}
          onChangeText={setBirthDate}
        />

        <Text style={styles.label}>Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder='08XXX-XXXX-XXXX'
          value={phoneNumber}
          onChangeText={setPhoneNumber}
        />

        <Text style={styles.label}>Status</Text>
        <TextInput
          style={styles.input}
          placeholder="(1 / 2) atau (Marriage / Single)"
          value={status}
          onChangeText={setStatus}
        />

        <Text style={styles.label}>Address</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          multiline
            placeholder='Address'
          value={address}
          onChangeText={setAddress}
        />

        {isEdit ? (
          <View style={styles.row}>
            <TouchableOpacity style={[styles.button, styles.btnUpdate]} onPress={saveData}>
              <Text style={styles.btnText}>Update</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.btnDelete]} onPress={deleteData}>
              <Text style={styles.btnText}>Delete</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={[styles.button, styles.btnAdd]} onPress={saveData}>
            <Text style={styles.btnText}>+ Add Data</Text>
          </TouchableOpacity>
        )}

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  button: {
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  btnAdd: { backgroundColor: '#B3E5FC', width: '100%' },
  btnUpdate: { backgroundColor: '#FFC107', width: '48%' },
  btnDelete: { backgroundColor: '#FF0000', width: '48%' },
  btnText: { fontWeight: 'bold', fontSize: 16, color: '#fff' },
});