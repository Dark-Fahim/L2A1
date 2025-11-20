# B6A1

TypeScript এ interfaces ও types এর মাঝে কিছু পার্থক্য হোলো : –
 
Typescript মুলত বাহ্যিক ভাবে type define করে variable  কে সেই type বেবহার করতে দেয়। Type alias ও Interfaces ব্যাবহার করে এই কাজ করা যায়। তবে দুটির মধ্যে কিছু পার্থক্য রয়েছে।

১. Types কে ‘ Type alias ’ ও বলা হয়। Type alias primitive types যেমন string অথবা আরো complex type যেমন objects বা array তে ব্যাবহার করা হয়।

Interfaces types এর মত মনে হলেও interfaces বেশির ভাগ ক্ষেত্রে object types এর জন্য ব্যাবহার করা হয়। 

২.Type alias এর ক্ষেত্রে আমরা চাইলেই extend করার সময় তার ভেতরে থাকা properties override করতে পারি।

তবে interfaces এর ক্ষেত্রে আমরা extend করার সময় override করতে পারি না। 

৩. Intersection extend ব্যাবহার করে বাড়ানো যায়, 
Type alias এ extend করা যায়না তবে intersection ( & ) ব্যাবহার করে আলাদা দুটি type alias একত্রে করা যায়। 




TypeScript এ Union ও Intersection ব্যাবহার করার উদাহরন দেওয়া হোলো : –

১. Union – 
	type roll = string | number ;
	const student = (rollNum : roll) => {
	console.log(rollNum);
}

২. Intersection –
	type name = {name : string};
	type roll = {roll : number};
	type student = name & age;
const studentInfo : student = {
	name : ‘Kamrul Hasan’,
roll  : 23 
}
