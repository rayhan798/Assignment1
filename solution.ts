// Problem 1
const processInput = (data: string | number | boolean): string | number | boolean => {
    if (typeof data === "string") return data.toUpperCase();
    if (typeof data === "number") return data * 10;
    return !data;
};




// Problem 2
const getLength = (data: string | any[]): number => {
    return data.length;
};





// Problem 3
class Person {
    constructor(public name: string, public age: number) { }
    getDetails = (): string => `Name: ${this.name}, Age: ${this.age}`;
}




// Problem 4
interface Item {
    title: string;
    rating: number;
}

const filterByRating = (items: Item[]): Item[] => items.filter(item => item.rating >= 4);





// Problem 5
interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

const filterActiveUsers = (users: User[]): User[] => users.filter(user => user.isActive);





// Problem 6
interface Car {
    title: string;
    manufacturer: string;
    year: number;
    isAvailable: boolean;
}

const printCarDetails = (carItem: Car): string => {
    const availabilityStatus = carItem.isAvailable ? "Yes" : "No";
    return `Title: ${carItem.title}, Manufacturer: ${carItem.manufacturer}, Year: ${carItem.year}, Available: ${availabilityStatus}`;
};





// Problem 7
const getUniqueValues = (
    arr1: (string | number)[],
    arr2: (string | number)[]
): (string | number)[] => {
    const unique: (string | number)[] = [];

    const exists = (val: string | number): boolean => {
        for (let i = 0; i < unique.length; i++) {
            if (unique[i] === val) return true;
        }
        return false;
    };

    for (let i = 0; i < arr1.length; i++) {
        const val = arr1[i];
        if (val !== undefined && !exists(val)) unique.push(val);
    }

    for (let i = 0; i < arr2.length; i++) {
        const val = arr2[i];
        if (val !== undefined && !exists(val)) unique.push(val);
    }

    return unique;
};






// Problem 8
interface Product {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

const calculateTotalPrice = (productsList: Product[]): number => {
    if (productsList.length === 0) return 0;

    return productsList
        .map(productItem => {
            let total = productItem.price * productItem.quantity;
            if (productItem.discount !== undefined) {
                total *= (1 - productItem.discount / 100);
            }
            return total;
        })
        .reduce((sum, value) => sum + value, 0);
};
