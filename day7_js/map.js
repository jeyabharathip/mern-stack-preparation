// 8. Create a Map containing student name, age and mark.
let map = new Map([["student name", "Alice"],["age", 18],["mark", 90]]);
console.log(map);
// 9. Add 3 key-value pairs using set().
map.set("address","nagercoil");
map.set("department","CSE");
map.set("year","4th");
console.log(map);

// 10. Retrieve values using get().
console.log(map.get("department"));
// 11. Check whether a key exists using has().
console.log(map.has("age"));

// 12. Iterate through a Map and print all keys and values.
for(let [key,value] of map){
    console.log(key + ":" +value);
}