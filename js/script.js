let currencyValue = document.querySelector('#naira')
let exchangeValue = document.querySelector('#dollar')
let currency = document.querySelector('#currency')
let exchange = document.querySelector('#exchange')
const convertBtn = document.querySelector('#convert')

const errorMessage = document.querySelector('.error')
// console.log(naira, dollar, convert);    

const rateNairaToDollar = 1380
const rateNairaToEuros = 1600
const rateNairaToPounds = 1850

const rateDollarToNaira = 0.07
const rateDollarToEuros = 100
const rateDollarToPounds = 120

function currencyConverter(){
    if (currency.value === 'naira'){
        convertToDollar = currencyValue.value / rateNairaToDollar
        convertToPounds = currencyValue.value / rateNairaToPounds
        convertToEuros = currencyValue.value / rateNairaToEuros

        if(exchange.value === 'dollar'){
            exchangeValue.value = convertToDollar
            errorMessage.innerText = ""
        }else if(exchange.value === 'pounds'){
            exchangeValue.value = convertToPounds
            errorMessage.innerText = ""
        }else if(exchange.value === 'euros'){
            exchangeValue.value = convertToEuros
            errorMessage.innerText = ""
        }else{
           errorMessage.innerText = "Select exchange in other currencies"
        }
    }
  
}


convertBtn.addEventListener('click', currencyConverter)

// convertBtn.onclick = currencyConverter