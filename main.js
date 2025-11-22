const { run, eq, lvar, or, and } = require('./logic.js');

// Var
let H =lvar("H"); // heroe
let A =lvar("A"); // aliado
let E =lvar("E"); // enemigo
let M =lvar("M"); // mentor

function esAliado(x, y) 
{
    return or(
        and(eq(x, "batman"), eq(y, "robin")),
        and(eq(x, "iron man"), eq(y, "spiderman")),
        and(eq(x, "wonder woman"), eq(y, "superman"))
    );
}

console.log("Aliados de batman:");
console.log(run(esAliado("batman", A), A));