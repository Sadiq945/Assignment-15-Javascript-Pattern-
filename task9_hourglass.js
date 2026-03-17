function hourglass(n){
for(let i=n;i>=1;i--){
let row=""
for(let j=1;j<=n-i;j++){
row+=" "
}
for(let k=1;k<=i;k++){
row+="* "
}
console.log(row)
}
for(let i=2;i<=n;i++){
let row=""
for(let j=1;j<=n-i;j++){
row+=" "
}
for(let k=1;k<=i;k++){
row+="* "
}
console.log(row)
}
}
hourglass(5)