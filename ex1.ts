interface aluno {
nome: string;
idade: number;
matriculado: boolean;
};
interface carro {
marca: string;
ano: number;
preco: number;
};
interface config {
tema: string
notificacoes: boolean
volume: number
}

const aluno = {
nome: "Maria",
idade: 22,
matriculado: true
};

const carro = {
marca: "Toyota",
ano: 2020,
preco: 85000.00
};
const config = {
tema: "escuro",
notificacoes: true,
volume: 80
};