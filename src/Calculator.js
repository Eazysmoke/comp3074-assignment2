import React, { useState } from 'react';
import { Keyboard, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { styles } from './styles';
import { calculatePay, parseNumber } from './pay';

const fields = [
  { key: 'hours', label: 'Hours worked', placeholder: '40' },
  { key: 'rate', label: 'Hourly rate ($)', placeholder: '20.00' },
  { key: 'tax', label: 'Tax rate (%)', placeholder: '15' },
];
const rows = [
  ['pay', 'Pay'],
  ['overtimePay', 'Overtime pay'],
  ['totalPay', 'Total pay'],
  ['tax', 'Tax'],
];
const dollars = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

export default function Calculator() {
  const [input, setInput] = useState({ hours: '', rate: '', tax: '' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function calculate() {
    Keyboard.dismiss();
    const [hours, rate, tax] = fields.map(({ key }) => parseNumber(input[key]));
    if (![hours, rate, tax].every(Number.isFinite) || tax > 100) {
      setResult(null);
      setError('Enter valid, non-negative hours and hourly rate, and a tax rate from 0 to 100.');
      return;
    }
    const nextResult = calculatePay(hours, rate, tax);
    if (!Object.values(nextResult).every(Number.isFinite)) {
      setResult(null);
      setError('These amounts are too large to calculate.');
      return;
    }
    setError('');
    setResult(nextResult);
  }

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Pay breakdown</Text>
      <View style={styles.card}>
        {fields.map(({ key, label, placeholder }) => (
          <View key={key} style={styles.field}>
            <Text style={styles.label}>{label}</Text>
            <TextInput
              accessibilityLabel={label}
              keyboardType="decimal-pad"
              value={input[key]}
              onChangeText={(value) => {
                setInput((current) => ({ ...current, [key]: value }));
                setError('');
              }}
              placeholder={placeholder}
              placeholderTextColor="#657780"
              style={styles.input}
            />
          </View>
        ))}
        <Pressable accessibilityRole="button" style={styles.primary} onPress={calculate}>
          <Text style={styles.primaryText}>Calculate</Text>
        </Pressable>
        {!!error && <Text accessibilityLiveRegion="polite" style={styles.error}>{error}</Text>}
      </View>
      {result && (
        <View style={styles.card} accessibilityLiveRegion="polite">
          {rows.map(([key, label]) => (
            <View key={key} style={styles.resultRow}>
              <Text style={key === 'totalPay' ? styles.total : styles.label}>{label}</Text>
              <Text style={key === 'totalPay' ? styles.total : styles.label}>{dollars.format(result[key])}</Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
