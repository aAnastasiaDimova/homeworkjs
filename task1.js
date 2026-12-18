function func(sum = 0) {
    const next = (num) => func(sum + num);
    
    next.toString = () => String(sum);
    
    next.valueOf = () => sum;
    
    return next;
}

console.log(+func(2)(3)(5));
console.log(`${func(2)(3)(5)}`);
console.log(func(2)(3)(5) == 10);
console.log(func(2)(3)(5) + 5);