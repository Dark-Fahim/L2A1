const formatValue = (input : string | number | boolean) : string | number | boolean  => {
    if(typeof input === 'string'){
        const makeUpperCase = input.toUpperCase();
        return makeUpperCase;
    } else if(typeof input === 'number'){
        const multiplyNumber = input * 10;
        return multiplyNumber;
    } else if(typeof input === 'boolean'){
        const makeOpositeValue = !input;
        return makeOpositeValue
    } 
throw new Error ('Invalid input')
}


const getLength = (value : string | any[]) : number  => {
    if(typeof value === 'string'){
        const numOfCharecters = value.length
        return numOfCharecters;
    }
    else if(Array.isArray(value)){
        return value.length;
    }
   throw new Error('Invalid type');
} 



class Person{
    name : string;
    age: number;
    
    constructor(name : string , age: number){
            this.name = name;
            this.age = age;
    }

    getDetails() : string {
        return `'Name: ${this.name}, Age: ${this.age}'`
    }
}



type itemsTypes = {
    title : string;
    rating : number;
}
const filterByRating = (items : itemsTypes[]) : itemsTypes[] => {
return items.filter(item => item.rating >= 4)
}


type Users = {
    id: number;
    name: string;
    email : string;
    isActive : boolean;
}

const filterActiveUsers = (users : Users[]) : Users[] => {
    return users.filter(user => user.isActive === true)
}


interface Book {
    title : string;
    author : string;
    publishedYear : number;
    isAvailable : boolean;
}

const printBookDetails = (books : Book) : string  => {
    const checkAvailability = books.isAvailable ? "Yes" : "No";
   return `Title: ${books.title}, Author: ${books.author}, Published: ${books.publishedYear}, Available: ${checkAvailability}`;
}


type valueType = string | number;

const getUniqueValues = (array1 : valueType[], array2 : valueType[]) : valueType[] => {
    const final : valueType[] = [];

    const uniqueValueChecker = ( value : valueType ) => {
        let isExists = false;
        for(let i = 0; i < final.length; i++ ){
            if(final[i] === value){
                isExists = true;
            }
           }
          if(!isExists) {
                final.push(value)
            }
        }

        for(let i = 0; i < array1.length; i++){
            uniqueValueChecker(array1[i]);
        }
        for(let i = 0; i < array2.length; i++){
            uniqueValueChecker(array2[i]);
        }
        return final;
}  



type Products = {
    name : string;
    price : number;
    quantity : number;
    discount? : number
}

const calculateTotalPrice = (products : Products[]) : number => {
    if(products.length === 0) {
        return 0;
    }

    return products.reduce((total, product) => {
        const actualPrice = product.price * product.quantity;
        if(product.discount !== undefined){
            const discountPrice = actualPrice * (1 - product.discount / 100);
        return total + discountPrice;
        }
        return total + actualPrice;
    }, 0)
}
