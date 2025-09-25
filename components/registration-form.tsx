import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Alert } from 'react-native';

// Simple registration form component
export default function RegistrationForm() {
  // State to hold form data - started with empty strings
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  // Handle text input changes - had to look up how to do dynamic keys
  const handleTextChange = (field: string, text: string) => {
    setFormData({
      ...formData,
      [field]: text
    });
  };

  // Submit handler - just shows an alert for now (will add real validation later)
  const handleSubmit = () => {
    // Basic check - at least name or email should be filled
    if (!formData.name && !formData.email) {
      Alert.alert('Wait!', 'Please enter at least your name or email');
      return;
    }
    
    Alert.alert(
      'Form Submitted!',
      `Name: ${formData.name}\nEmail: ${formData.email}`,
      [{ text: 'OK', style: 'default' }]
    );
  };

  // Show preview only when we have some data
  const showPreview = formData.name.trim() !== '' || formData.email.trim() !== '';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      
      {/* Preview section - shows what we've typed so far */}
      {showPreview && (
        <View style={styles.previewBox}>
          <Text style={styles.previewLabel}>Your info:</Text>
          {formData.name ? (
            <Text style={styles.previewText}>Name: {formData.name}</Text>
          ) : null}
          {formData.email ? (
            <Text style={styles.previewText}>Email: {formData.email}</Text>
          ) : null}
        </View>
      )}

      {/* Name input */}
      <TextInput
        style={styles.inputField}
        placeholder="Full name"
        value={formData.name}
        onChangeText={(text) => handleTextChange('name', text)}
        autoCapitalize="words"
      />

      {/* Email input */}
      <TextInput
        style={styles.inputField}
        placeholder="Email address"
        value={formData.email}
        onChangeText={(text) => handleTextChange('email', text)}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      {/* Password input */}
      <TextInput
        style={styles.inputField}
        placeholder="Password"
        value={formData.password}
        onChangeText={(text) => handleTextChange('password', text)}
        secureTextEntry={true}
      />

      {/* blue color */}
      <Button 
        title="Sign Up" 
        onPress={handleSubmit}
        color="#4a6fa5"
      />
    </View>
  );
}

// Styles  
const styles = StyleSheet.create({
  container: {
    padding: 20,
    margin: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333'
  },
  inputField: {
    height: 45,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 15,
    backgroundColor: 'white'
  },
  previewBox: {
    backgroundColor: '#e9ecef',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#dee2e6'
  },
  previewLabel: {
    fontWeight: '600',
    marginBottom: 5,
    color: '#495057'
  },
  previewText: {
    fontSize: 14,
    color: '#6c757d'
  }
});