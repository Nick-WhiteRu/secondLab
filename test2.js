/**
 * @param {...number} arr - массив для вывода
 */
function printArray(...arr){ 
  for (let i = 0; i < arr.length; i++){
    console.log(`Element ${i}: value ${arr[i]}`);
  }
}

printArray(1, 3, 4, 5, 6);

/**
 * @param {...number} arr - массив для вывода 
 */
function printArray1(...arr){ 
  for (let i = 0; i < arr.length; i++){
    console.log(`${i}: value ${arr[i]}`);
  }
}
printArray1(11, 3, 4, 5, 6);

/**
 * @param {array} array - массив для обхода
 * @param {function} callback - функция для каждого элемента
 */
function forEach ( array, callback){
  for ( let i = 0; i < array.length; i++){
    callback ( arr[i], i , array )
  }

}
/**
 * * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция, трансформирующая элемент.
 * @returns {Array} Новый массив с преобразованными элементами.
 */
function map(array, callback) {
    const newArray = [];
    for (let i = 0; i < array.length; i++) {
        newArray[i] = callback(array[i], i, array);
    }
    return newArray;
}

/**
 * @param {array} array - массив для фильтрации 
 * @param {function} callback - возвращает true или false для элементов
 * @returns {array} - новый отфильтрованный массив
 */
function filter ( array, callback) { 
    const filtered = [];
       for (let i = 0; i < array.length; i++){
        if (callback( array[i], index, array))
            filtered.push(array[i]);
       }
    return filtered;
}

/**
 * @param {Array} array - Массив для поиска.
 * @param {Function} callback - Условие поиска.
 * @returns {*} Найденный элемент или undefined.
 */
function find (array, callback){
    for (let i = 0; i < array.length; i++){
        if (array[i], index, array) return array[i];
       
    } 
    return undefined;
}

/**
 * @param {Array} array - Массив для проверки.
 * @param {Function} callback - Условие проверки.
 * @returns {boolean} true, если хотя бы один элемент подходит.
 */
function some (array, callback){
     for (let i = 0; i < array.length; i++){
        if (callback(array[i], index, array)) return true;
     }
     return false;
}

/**
 * @param {Array} array - Массив для проверки.
 * @param {Function} callback - Условие проверки.
 * @returns {boolean} true, если все элементы подходят.
 */
function every (array, callback) { 
    for (let i = 0; i < array.length; i++){
        if (!callback (array[i], index, array)) return false;
    }
    return true;
}


/**
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция, изменяющая аккумулятор.
 * @param {*} [initialValue] - Начальное значение аккумулятора.
 * @returns {accumulator} -  Итоговое значение аккумулятора.
 */
function reduce(array, callback, initialValue) {
    let accumulator;
    let startIndex;
    if (initialValue !== undefined) {
        accumulator = initialValue; 
        startIndex = 0;           
    } else {
        if (array.length === 0) return undefined; 
        accumulator = array[0];    
        startIndex = 1;            
    }
    for (let i = startIndex; i < array.length; i++) {
        accumulator = callback(accumulator, array[i], i, array);
    }
    return accumulator;
}