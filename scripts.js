let convertButton = document.querySelector(".bt-convert")
let currencyValueToConvert = document.querySelector(".valueToConvert")
let currencyValueConverted = document.querySelector(".valueConverted")
let imgValueToConvert = document.querySelector(".logo-ip")
let imgValueConverted = document.querySelector(".logo-op")
let labelToConvert = document.querySelector(".labelToConvert")
let labelConverted = document.querySelector(".labelConverted")

async function convertValues() {
    let fromConvert = document.getElementById("ip-curr").value
    let toConvert = document.getElementById("op-curr").value
    let valueToConvert = document.getElementById("ip-value").value
    //let cambio = await fetch('https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL,GBP-BRL').then(response => response.json())
    let cambioFormated = ""
    let valueConverted = 0
    let formURLCambio = `https://economia.awesomeapi.com.br/last/`
    if (toConvert != fromConvert) {
        switch (toConvert) {
            case 'real':
                cambioFormated = 'BRL'
                formURLCambio += 'BRL-'
                break
            case 'dolar':
                cambioFormated = 'USD'
                formURLCambio += 'USD-'
                break
            case 'euro':
                cambioFormated = 'EUR'
                formURLCambio += 'EUR-'
                break
            case 'libra':
                cambioFormated = 'GBP'
                formURLCambio += 'GBP-'
                break
            case 'bitcoin':
                cambioFormated = 'BTC'
                formURLCambio += 'BTC-'
        }

        switch (fromConvert) {
            case 'real':
                cambioFormated += 'BRL'
                formURLCambio += 'BRL'
                break
            case 'dolar':
                cambioFormated += 'USD'
                formURLCambio += 'USD'
                break
            case 'euro':
                cambioFormated += 'EUR'
                formURLCambio += 'EUR'
                break
            case 'libra':
                cambioFormated += 'GBP'
                formURLCambio += 'GBP'
                break
            case 'bitcoin':
                cambioFormated += 'BTC'
                formURLCambio += 'BTC'
        }
        let cambio = await fetch(formURLCambio).then(response => response.json())
        valueConverted = valueToConvert / cambio[cambioFormated].ask
    } else {
        valueConverted = valueToConvert
    }

    if (fromConvert == 'real') {
        currencyValueToConvert.innerHTML = Intl.NumberFormat("pt-BR", {
            style: 'currency',
            currency: 'BRL'
        }).format(valueToConvert)
        imgValueToConvert.src = './assets/brasil 2.png'
        labelToConvert.innerText = "Real"

    } else if (fromConvert == 'dolar') {
        currencyValueToConvert.innerHTML = Intl.NumberFormat('us-US', {
            style: 'currency',
            currency: 'USD'
        }).format(valueToConvert)
        imgValueToConvert.src = './assets/estados-unidos (1) 1.png'
        labelToConvert.innerText = "Dólar Americano"
    } else if (fromConvert == 'euro') {
        currencyValueToConvert.innerHTML = Intl.NumberFormat('es-ES', {
            style: 'currency',
            currency: 'EUR'
        }).format(valueToConvert)
        imgValueToConvert.src = './assets/Euro.png'
        labelToConvert.innerText = "Euro"
    } else if (fromConvert == 'libra') {
        currencyValueToConvert.innerHTML = Intl.NumberFormat('us-UK', {
            style: 'currency',
            currency: 'GBP'
        }).format(valueToConvert)
        imgValueToConvert.src = './assets/libra 1.png'
        labelToConvert.innerText = "Libra Esterlina"
    } else if (fromConvert == 'bitcoin') {
        currencyValueToConvert.innerHTML = Intl.NumberFormat('us-US', {
            style: 'currency',
            currency: 'BTC'
        }).format(valueToConvert)
        imgValueToConvert.src = './assets/bitcoin 1.png'
        labelToConvert.innerText = "Bitcoin"
    }

    if (toConvert == 'dolar') {
        currencyValueConverted.innerHTML = Intl.NumberFormat('us-US', {
            style: 'currency',
            currency: 'USD'
        }).format(valueConverted)
        imgValueConverted.src = './assets/estados-unidos (1) 1.png'
        labelConverted.innerText = "Dólar Americano"
    } else if (toConvert == 'real') {
        currencyValueConverted.innerHTML = Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        }).format(valueConverted)
        imgValueConverted.src = './assets/brasil 2.png'
        labelConverted.innerText = "Real"
    } else if (toConvert == 'euro') {
        currencyValueConverted.innerHTML = Intl.NumberFormat('es-ES', {
            style: 'currency',
            currency: 'EUR'
        }).format(valueConverted)
        imgValueConverted.src = './assets/Euro.png'
        labelConverted.innerText = "Euro"
    } else if (toConvert == 'libra') {
        currencyValueConverted.innerHTML = Intl.NumberFormat('us-UK', {
            style: 'currency',
            currency: 'GBP'
        }).format(valueConverted)
        imgValueConverted.src = './assets/libra 1.png'
        labelConverted.innerText = "Libra Esterlina"
    } else if (toConvert == 'bitcoin') {
        currencyValueConverted.innerHTML = Intl.NumberFormat('us-US', {
            style: 'currency',
            currency: 'BTC'
        }).format(valueConverted)
        imgValueConverted.src = './assets/bitcoin 1.png'
        labelConverted.innerText = "Bitcoin"
    }
}
convertButton.addEventListener('click', convertValues)