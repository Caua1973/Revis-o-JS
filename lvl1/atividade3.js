let salario = Number(prompt("Qual o salário?"))
let horPMês = Number(prompt("Quantas horas você trabalhou no mês?"))

let valH = (salario / horPMês)
let valM = (valH / 60)
let valS = (valM / 60)

alert ("Valor por hora:" + valH +
    "\nValor por minuto:" + valM +
    "\nValor por segundo" + valS
)