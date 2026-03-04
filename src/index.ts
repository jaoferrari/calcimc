import promptSync from "prompt-sync"; // Requisito do lab [cite: 91]

const prompt = promptSync();

interface RegistroIMC { // Tipagem forte [cite: 90]
    nome: string;
    peso: number;
    altura: number;
    imc: number;
    classificacao: string;
}

const historico: RegistroIMC[] = [];
let opcao: string = "";

do { // Loop obrigatório [cite: 92]
    console.log("\n--- CALCULADORA DE IMC ---");
    console.log("1. Novo Cálculo | 2. Histórico | 0. Sair");
    opcao = prompt("Escolha: ");

    switch (opcao) { // Estrutura switch case solicitada [cite: 10]
        case "1":
            const nome: string = prompt("Nome: ");
            const peso: number = Number(prompt("Peso (kg): "));
            const altura: number = Number(prompt("Altura (ex: 1.75): "));

            const imc = peso / (altura * altura);
            let classe = "";
            if (imc < 18.5) classe = "Abaixo do peso";
            else if (imc < 25) classe = "Peso normal";
            else classe = "Sobrepeso/Obesidade";

            historico.push({ nome, peso, altura, imc, classificacao: classe });
            console.log(`\nResultado: ${imc.toFixed(2)} - ${classe}`);
            break;
        case "2":
            console.log("\n--- HISTÓRICO ---");
            historico.forEach(r => console.log(`${r.nome}: ${r.imc.toFixed(2)}`));
            break;
    }
} while (opcao !== "0");
