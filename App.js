import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, TextInput, TouchableOpacity, Alert } from 'react-native';
import { api } from './services/api'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { MyPicker } from './src/Picker';
import CurrencyInput from 'react-native-currency-input';


export default function App() {

  const [currencys, setCurrencys] = useState([])
  const [selectedCurrency, setSelectedCurrency] = useState(null)
  const [loading, setLoading] = useState(true)
  const [input, setInput] = useState(0)
  const [brlValue, setBrlValue] = useState(0)
  const [convertedValue, setConvertedValue] = useState(0)
  const [textButton, setTextButton] = useState('Converter')
  const [converted, setConverted] = useState(false)

  useEffect(() => {
    async function getKeys() {
      try {
        let response = await api.get("latest/usd")
        let array = []
        Object.keys(response.data.conversion_rates).map((key) => {
          array.push({ key: key, label: key, value: key })
        })
        setCurrencys(array)
        setSelectedCurrency(array[0].key)
        setLoading(false)
      } catch (e) {
        console.log(e)
      }

    }
    getKeys()
  }, [])

  async function calculate(brlValue, currencyPicked) {
    if (converted) {
      setTextButton('Calcular')
      setInput(0)
      setConverted(false)
    } else {
      setTextButton('Tentar Novamente')
      setConverted(true)
    }
    if (input !== '0' && input !== 0) {
      try {
        let response = await api.get(`/pair/BRL/${currencyPicked}`)
        let conversionRate = response.data.conversion_rate
        console.log(conversionRate)
        setConvertedValue(input * conversionRate)
      } catch (e) {
        console.log(e)
      }
    } else {
      alert("Digite um Valor em BRL!")
      return
    }

  }

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator color={'#000'} size={'large'} />
      </View>
    )
  } else {
    return (
      <SafeAreaProvider>
        <StatusBar style="auto" />
        <SafeAreaView style={styles.container}>
          <View style={styles.ccTitleContainer}>
            <Text style={styles.ccTitle}>Currency Converter</Text>
          </View>
          <View style={styles.pickerContainer}>
            <MyPicker currencys={currencys} selected={selectedCurrency} onChange={(value) => {
              setSelectedCurrency(value)
            }} />
            <Text style={styles.brlText}>Valor em Reais</Text>
            <CurrencyInput maxLength={20} delimiter={'.'} prefix='R$' value={input} onChangeValue={(value) => {
              setInput(value)
              console.log(typeof (value))
            }} style={styles.input}></CurrencyInput>
            <TouchableOpacity style={styles.btn} onPress={() => {
              setBrlValue(input)
              console.log(brlValue)
              calculate(brlValue, selectedCurrency)
            }}>
              <Text style={styles.btnText}>{textButton}</Text>
            </TouchableOpacity>
          </View>
          <View style={[styles.resultContainer, { display: converted ? 'flex' : 'none' }]}>
            <View style={styles.resultTextContainer}>
              <Text style={styles.resultText}>Conversão concluída</Text>
            </View>
            <View style={styles.convertContainer}>
              <View style={styles.currencyContainer}>
                <Text style={styles.currencyTitle}>BRL(R$):</Text>
                <Text style={styles.currencyResult}>{brlValue.toFixed(2)}</Text>
              </View>
              <View style={styles.currencyContainer}>
                <Text style={styles.currencyTitle}>{selectedCurrency}:</Text>
                <Text style={styles.currencyResult}>{convertedValue.toFixed(2)}</Text>
              </View>
            </View>
          </View>

        </SafeAreaView>
      </SafeAreaProvider >

    );
  }


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#442A37',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2
  },
  ccTitleContainer: {
    width: '90%',

    backgroundColor: '#4ECDC4',
    borderTopEndRadius: 8,
    borderTopStartRadius: 8,
    justifyContent: 'center',
    padding: 10
  },
  ccTitle: {
    fontSize: 18,
    fontWeight: 500,
    color: '#FFFFF0'
  },
  pickerContainer: {
    backgroundColor: '#FFF',
    width: '90%',
    padding: 10,
    borderBottomEndRadius: 8,
    borderBottomStartRadius: 8,
  },
  brlText: {
    marginTop: 10,
    marginBottom: 5,
    paddingStart: 5
  }
  ,
  input: {
    borderColor: '#4ECDC4',
    borderWidth: 2,
    borderRadius: 10,
    fontSize: 16
  },
  btn: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#4ECDC4',
    marginVertical: 10,
    padding: 10,
    borderRadius: 10
  },
  btnText: {
    color: '#FFF',
    fontSize: 18
  },
  resultContainer: {
    width: '90%',
    marginTop: 20,
    justifyContent: 'center',

  },
  resultTextContainer: {
    padding: 10,
    backgroundColor: '#4ECDC4',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  resultText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#FFF'
  },
  convertContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    backgroundColor: '#FFF',
    flexWrap: 'wrap',
    gap: 10
  },
  currencyContainer: {
    backgroundColor: '#4ECDC4',
    padding: 10,
    borderRadius: 5
  },
  currencyTitle: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 500,
    color: '#FFF'
  },
  currencyResult: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 500,
    color: '#FFF'
  }

});
