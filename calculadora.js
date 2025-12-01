// archivo: calculadora.js
class Calculadora {
  constructor() {
    this.operaciones = [];
  }
 
  sumar(a, b) {
    const resultado = a + b;
    this.registrarOperacion('suma', a, b, resultado);
    return resultado;
  }
 
  restar(a, b) {
    const resultado = a - b;
    this.registrarOperacion('resta', a, b, resultado);
    return resultado;
  }
 
  multiplicar(a, b) {
    const resultado = a * b;
    this.registrarOperacion('multiplicación', a, b, resultado);
    return resultado;
  }
 
  dividir(a, b) {
    if (b === 0) {
      throw new Error('No se puede dividir por cero');
    }
    const resultado = a / b;
    this.registrarOperacion('división', a, b, resultado);
    return resultado;
  }
 
  registrarOperacion(tipo, a, b, resultado) {
    this.operaciones.push({
      tipo,
      operandos: [a, b],
      resultado,
      timestamp: new Date()
    });
  }
 
  obtenerHistorial() {
    return this.operaciones.map(op => ({
      operacion: `${op.operandos[0]} ${this.obtenerSimbolo(op.tipo)} ${op.operandos[1]} = ${op.resultado}`,
      fecha: op.timestamp.toLocaleString()
    }));
  }
 
  obtenerSimbolo(tipo) {
    const simbolos = {
      suma: '+',
      resta: '-',
      multiplicación: '×',
      división: '÷'
    };
    return simbolos[tipo] || '?';
  }
 
  obtenerEstadisticas() {
    const total = this.operaciones.length;
    const tipos = this.operaciones.reduce((acc, op) => {
      acc[op.tipo] = (acc[op.tipo] || 0) + 1;
      return acc;
    }, {});
 
    return { total, tipos };
  }
}

// Procesar argumentos de línea de comandos
const args = process.argv.slice(2);

if (args.length === 0) {
  console.log('=== CALCULADORA NODE.JS ===\n');
  console.log('Uso: node calculadora.js <operacion> <numero1> <numero2>');
  console.log('\nOperaciones disponibles:');
  console.log('  sumar        - Suma dos números');
  console.log('  restar       - Resta dos números');
  console.log('  multiplicar  - Multiplica dos números');
  console.log('  dividir      - Divide dos números');
  console.log('\nEjemplos:');
  console.log('  node calculadora.js sumar 5 3');
  console.log('  node calculadora.js restar 10 4');
  console.log('  node calculadora.js multiplicar 6 7');
  console.log('  node calculadora.js dividir 15 3');
  process.exit(0);
}

const calc = new Calculadora();
const operacion = args[0].toLowerCase();
const num1 = parseFloat(args[1]);
const num2 = parseFloat(args[2]);

// Validar que los números sean válidos
if (isNaN(num1) || isNaN(num2)) {
  console.error('Error: Los argumentos deben ser números válidos');
  console.log('Ejemplo: node calculadora.js sumar 5 3');
  process.exit(1);
}

// Ejecutar la operación solicitada
try {
  let resultado;
  
  switch (operacion) {
    case 'sumar':
      resultado = calc.sumar(num1, num2);
      break;
    case 'restar':
      resultado = calc.restar(num1, num2);
      break;
    case 'multiplicar':
      resultado = calc.multiplicar(num1, num2);
      break;
    case 'dividir':
      resultado = calc.dividir(num1, num2);
      break;
    default:
      console.error(`Error: Operación "${operacion}" no reconocida`);
      console.log('Operaciones disponibles: sumar, restar, multiplicar, dividir');
      process.exit(1);
  }
  
  console.log(resultado);
  
} catch (error) {
  console.error('Error:', error.message);
  process.exit(1);
}