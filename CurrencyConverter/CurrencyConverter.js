const latestExchangeRate = 0.11387;

function handleRupeeInput(input)
{
    document.getElementById('dollar').value = (latestExchangeRate * input).toFixed(2);
}
document.getElementById('rupee').addEventListener('input', (e) => {
    if(e.target.value.trim())
    {
        handleRupeeInput(e.target.value); 
        
    }
    else{
        document.getElementById('dollar').value='';
    }
});