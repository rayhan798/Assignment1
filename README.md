# TypeScript Assignment – Problems 1–8

##  Blog Post (Bangla)

### 1. What are some differences between interfaces and types in TypeScript?
<!-- answer -->
TypeScript-এ interface এবং type দুইটি ব্যবহার করা হয় object structures বা type define করার জন্য, কিন্তু তাদের মধ্যে কিছু subtle পার্থক্য আছে:

1. Declaration Merging
   - Interface সমর্থন করে **declaration merging**, মানে একই নামের interface একাধিকবার declare করা হলে তারা merge হয়ে যায়।  
   - Type এর ক্ষেত্রে এটা সম্ভব নয়। একই নামের type declare করলে error হবে।  

   ```ts
   interface User {
       name: string;
   }
   interface User {
       age: number;
   }




### 2. What is the use of the keyof keyword in TypeScript? Provide an example.

<!-- answer -->
keyof keyword TypeScript-এ ব্যবহার করা হয় একটি object type-এর সব key-এর union type তৈরি করার জন্য।
এটি খুবই কাজে আসে যখন আমরা generic বা reusable function বানাই যেটা object-এর property access করবে এবং type-safe হবে।
```ts
interface User {
    id: number;
    name: string;
    email: string;
}

type UserKeys = keyof User;

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
    return obj[key];
}

const user: User = { id: 1, name: "Rayhan", email: "rayhan@example.com" };

const userName = getProperty(user, "name");  
const userEmail = getProperty(user, "email"); 

