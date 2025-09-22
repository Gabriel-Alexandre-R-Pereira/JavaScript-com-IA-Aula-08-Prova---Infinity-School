let aluno = {
    nome: "João",
    notas: [7, 8, 9, 10],

    adicionarNota(nota) {
        this.notas = [...this.notas, nota];
    },

    calcularMedia() {
        const somaNotas = this.notas.reduce((soma, nota) => {
            return soma + nota
        }, 0);

        const mediaAluno = somaNotas / this.notas.length;

        return mediaAluno;
    }
}

let escolhaProfessor;

do {
    const { nome } = aluno;
    escolhaProfessor = Number(prompt(`
        Nome: ${nome}
        - Digite "1" para exibir notas.
        - Digite "2" para adicionar uma nota.
        - Digite "3" para calcular média.
        - Digite qualquer outra coisa para sair.`));
    
    switch (escolhaProfessor) {
        case 1:
            const notasString = aluno.notas.join(`
                `)
            alert(`Notas de ${nome}:
                ${notasString}`)
            break;
        case 2:
            const novaNota = Number(prompt(`Digite a nova nota de ${nome}:`));
            aluno.adicionarNota(novaNota);

            if (aluno.notas.includes(NaN)) {
                aluno.notas.pop();
                alert(`Erro ao adicionar nova nota de ${nome}.`);
            } else {
                alert(`Nova nota de ${nome} adicionada.`);
            }
            break;
        case 3:
            alert(`Média de ${nome}:
            ${aluno.calcularMedia()}`);
            break;
    }
} while ((escolhaProfessor === 1) || (escolhaProfessor === 2) || (escolhaProfessor === 3));