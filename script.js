document.addEventListener('DOMContentLoaded', () => {
    // --- Ex 1 ---
    document.getElementById('ex1-btn').addEventListener('click', () => {
        const numero = parseFloat(document.getElementById('ex1-numero').value);
        const resultadoDiv = document.getElementById('ex1-resultado');
        if (isNaN(numero)) {
            resultadoDiv.textContent = 'Por favor, digite um número válido.';
            return;
        }
        if (numero > 0) resultadoDiv.textContent = `O número ${numero} é positivo.`;
        else if (numero < 0) resultadoDiv.textContent = `O número ${numero} é negativo.`;
        else resultadoDiv.textContent = 'O número é igual a zero.';
    });

    // --- Ex 2 ---
    document.getElementById('ex2-btn').addEventListener('click', () => {
        const idade = parseInt(document.getElementById('ex2-idade').value);
        const resultadoDiv = document.getElementById('ex2-resultado');
        if (isNaN(idade)) {
            resultadoDiv.textContent = 'Por favor, digite uma idade válida.';
            return;
        }
        resultadoDiv.textContent = idade >= 18 ? 'A pessoa é maior de idade.' : 'A pessoa é menor de idade.';
    });

    // --- Ex 3 ---
    document.getElementById('ex3-btn').addEventListener('click', () => {
        const resultadoDiv = document.getElementById('ex3-resultado');
        resultadoDiv.textContent = Array.from({length: 10}, (_, i) => i + 1).join(' - ');
    });

    // --- Ex 4 ---
    document.getElementById('ex4-btn').addEventListener('click', () => {
        const numero = parseInt(document.getElementById('ex4-numero').value);
        const resultadoDiv = document.getElementById('ex4-resultado');
        if (isNaN(numero)) {
            resultadoDiv.innerHTML = 'Digite um número para a tabuada.';
            return;
        }
        let tabuada = '';
        for (let i = 1; i <= 10; i++) tabuada += `${numero} x ${i} = ${numero * i}<br>`;
        resultadoDiv.innerHTML = tabuada;
    });

    // --- Ex 5 ---
    document.getElementById('ex5-btn').addEventListener('click', () => {
        const resultadoDiv = document.getElementById('ex5-resultado');
        let contagem = '';
        for (let i = 10; i >= 1; i--) contagem += i + ' - ';
        resultadoDiv.textContent = contagem.slice(0, -3); // Remove o último " - "
    });

    // --- Ex 6 ---
    document.getElementById('ex6-btn').addEventListener('click', () => {
        const senha = document.getElementById('ex6-senha').value;
        document.getElementById('ex6-resultado').textContent = senha === '1234' ? 'Acesso permitido!' : 'Senha incorreta.';
    });

    // --- Ex 7 ---
    document.getElementById('ex7-btn').addEventListener('click', () => {
        const num1 = parseFloat(document.getElementById('ex7-num1').value);
        const num2 = parseFloat(document.getElementById('ex7-num2').value);
        const resultadoDiv = document.getElementById('ex7-resultado');
        if (isNaN(num1) || isNaN(num2)) {
            resultadoDiv.textContent = 'Por favor, digite dois números válidos.';
            return;
        }
        resultadoDiv.textContent = `A soma é: ${num1 + num2}`;
    });

    // --- Ex 8 ---
    document.getElementById('ex8-btn').addEventListener('click', () => {
        const numero = parseInt(document.getElementById('ex8-numero').value);
        const resultadoDiv = document.getElementById('ex8-resultado');
        if (isNaN(numero)) {
            resultadoDiv.textContent = 'Digite um número válido.';
            return;
        }
        resultadoDiv.textContent = (numero % 2 === 0) ? `O número ${numero} é par.` : `O número ${numero} é ímpar.`;
    });
    
    // --- Ex 9 ---
    document.getElementById('ex9-btn').addEventListener('click', () => {
        const limite = parseInt(document.getElementById('ex9-limite').value);
        const resultadoDiv = document.getElementById('ex9-resultado');
        if (isNaN(limite) || limite < 1) {
            resultadoDiv.textContent = 'Digite um número válido (maior que 0).';
            return;
        }
        let soma = 0;
        for (let i = 1; i <= limite; i++) soma += i;
        resultadoDiv.textContent = `A soma de todos os números de 1 até ${limite} é ${soma}.`;
    });

    // --- Ex 10 ---
    document.getElementById('ex10-btn').addEventListener('click', () => {
        const numero = parseInt(document.getElementById('ex10-numero').value);
        const resultadoDiv = document.getElementById('ex10-resultado');
        if (isNaN(numero)) {
            resultadoDiv.textContent = 'Digite um número válido.';
            return;
        }
        function ehPrimo(num) {
            if (num <= 1) return false;
            for (let i = 2; i < num; i++) { if (num % i === 0) return false; }
            return true;
        }
        resultadoDiv.textContent = ehPrimo(numero) ? `O número ${numero} é primo.` : `O número ${numero} não é primo.`;
    });
});