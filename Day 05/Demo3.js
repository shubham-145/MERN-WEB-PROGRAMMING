function Executer(fn, num1, num2)
{
    const result = fn(num1, num2)
    return result
}    

function add(num1, num2)
{
    return num1 + num2
}

function subtract(num1, num2)
{
    return num1 - num2
}

function multiply(num1, num2)
{
    return num1 * num2
}

function division(num1, num2)
{
    if(num2 !== 0)
    {
        return num1 / num2
    }
    else
    {
        console.error("Error: Division by zero is not allowed.")
        return null
    }
}