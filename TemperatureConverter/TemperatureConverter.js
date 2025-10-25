const input = document.getElementById('input');
const type = document.getElementById('type');
// const kelvinInput = document.getElementById('kelvin');
const kelvinConstant = 273.15;
const answer = document.getElementById('answer');

// console.log(celciusInput, fahrenheitInput, kelvinInput);



input.addEventListener('input', () => answer.textContent = '');
function handleSubmit()
{
    const value = input.value;
    if(type.value === '1')
    {
        console.log(type.value);
        answer.textContent = `Converted to Fahrenheit from Celcius: ${(input.value)*(9/5) + 32} F`;
        
    }
    else
    {
        console.log(type.value);
        answer.textContent = `Converted to Celcius from Fahrenheit: ${((input.value)-(32))*(5/9)} C`;
    }
}

