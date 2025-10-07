let transacciones = [
    { id: 1, tipo: "deposito", monto: 1000, fecha: "2024-01-15", categoria: "salario" },
    { id: 2, tipo: "retiro", monto: 200, fecha: "2024-01-16", categoria: "compras" },
    { id: 3, tipo: "deposito", monto: 500, fecha: "2024-01-17", categoria: "freelance" }
];

const procesarTransacciones = (nuevasTransacciones) => {
    transacciones = [...transacciones, ...nuevasTransacciones];
    console.log('Transacciones agregadas');
};

const calcularBalance = () => {
    let balance = transacciones.reduce((total, t) => {
        return t.tipo === "deposito" ? total + t.monto : total - t.monto;
    }, 0);
    console.log('Balance actual: $' + balance);
    return balance;
};

const analizarGastos = (periodo = "mes") => {
    let gastos = transacciones.filter(t => t.tipo === "retiro");
    console.log('Gastos del ' + periodo + ': $' + gastos.reduce((sum, g) => sum + g.monto, 0));
};

const buscarTransacciones = (criterios = {}) => {
    let resultado = transacciones.filter(t => {
        return (!criterios.tipo || t.tipo === criterios.tipo) &&
               (!criterios.categoria || t.categoria === criterios.categoria);
    });
    console.log('Transacciones encontradas:', resultado);
    return resultado;
};

procesarTransacciones([{ id: 4, tipo: "retiro", monto: 150, fecha: "2024-01-18", categoria: "comida" }]);
calcularBalance();
analizarGastos("mes");
buscarTransacciones({ tipo: "deposito" });