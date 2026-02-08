function HashMap(){
    let capacity = 16
    let loadFactor = 0.75
    let size = 0;
    let bucketArray = new Array(capacity).fill(null);
    function hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
        hashCode = primeNumber * hashCode + key.charCodeAt(i);
        hashCode = hashCode % capacity
        }
        return hashCode;
    } 
    function set (key,value){
        let index = hash(key)
        if (index < 0 || index >= bucketArray.length) {
            throw new Error("Trying to access index out of bounds");
        }
        if (bucketArray[index] == null){
            bucketArray[index] = []
        } 
        for (const entry of bucketArray[index])
            if (entry[0] == key){
                entry[1] = value
                return
            }
            bucketArray[index].push([key,value])
            size = size + 1
            if (size >= capacity * loadFactor){
                // resize()
            }
  }
  function get(key){
    let index = hash(key)
    if (index < 0 || index >= bucketArray.length) {
        throw new Error("Trying to access index out of bounds");
    }
    if (bucketArray[index] == null){
        return undefined
    }
    for (const entry of bucketArray[index]){
        if(entry[0] == key){
            return entry[1]
        }
    }
    return undefined
    }
  function has (key){
    let index = hash(key)
    if (index < 0 || index >= bucketArray.length) {
        throw new Error("Trying to access index out of bounds");
    }
    if (bucketArray[index] == null){
        return false
    }
    for(const entry of bucketArray[index] ){
        if (entry[0] == key){
            return true
        }
    }
    return false
  }
  function remove (key){
    let index = hash(key)
    if (index < 0 || index >= bucketArray.length) {
        throw new Error("Trying to access index out of bounds");
    }
    if (bucketArray[index] == null){
        return false
    }
    for (let i = 0; i <bucketArray[index].length; i++){
        if (bucketArray[index][i][0] == key){
            bucketArray[index].splice(i,1)
            size= size - 1
            return true
        }
    }
    return false
  }
  function length(){
    return size
  }
  function clear(){
    bucketArray = new Array(capacity).fill(null)
    size = 0
    return "target deleted successfuly"
  }
  function keys (){
    let keysarray = []
    for (const bucket of bucketArray){
        if(bucket != null){
            for(const entry of bucket){
                keysarray.push(entry[0])
            }
        }
    }
    return keysarray
  }
  function values (){
    let valuearray = []
    for (const bucket of bucketArray){
        if(bucket != null){
            for(const entry of bucket){
                valuearray.push(entry[1])
            }
        }
    }
    return valuearray
  }
  function entries (){
    let entryarray = []
    for (const bucket of bucketArray){
        if(bucket != null){
            for(const entry of bucket){
                entryarray.push(entry)
            }
        }
    }
    return entryarray
  }
    return {
    get,
    set,
    has,
    entries,
    values,
    keys,
    remove,
    length,
    clear
  }
}
const test = HashMap()
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
console.log(test.entries())
console.log(test.get("jacket"))
console.log(test.length())
test.set('lady','silver')
console.log(test.entries())
console.log(test.length())
console.log(test.has("kite"))
console.log(test.keys())
console.log(test.has("kite"))
console.log(test.remove('kite'))
console.log(test.entries())
console.log(test.clear())
