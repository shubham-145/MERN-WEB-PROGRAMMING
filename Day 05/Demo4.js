const person = {}
person.name = "Niraj"
person.age = 20

console.log(person)


const car = {
    name : "BMW",
    model : "M4",
    year : 2020,
    owner : "JOHN"
}

console.log(car)


function book(name, author, price)
{
    this.name = name
    this.author = author
    this.price = price 
}

let b = new book("Harry Potter", "J.K.Rowlings", 2000)

console.log(b)