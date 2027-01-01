const person = {
    name: "Trinadh",
    age: 30,
    city: "Bangalore",
    phone: "987654321",
};

const updatedPerson = {
    person,
    add: {
        Flat: 101,
        block: "Block11",
        location: "Kondapur"
    }
}

const level3 = {
    updatedPerson,
    add2: {
        PIN: 500090
    }
}

const level4 = {
    level3,
    add2: {
        newPIN: "asdfqwer"
    }
}
console.log(level4); // , { depth: null });

console.dir(level4, { depth: 3 });  