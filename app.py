from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def index():
    if request.method == 'GET':
        return render_template('index.html', resultado=False)
    
    elif request.method == 'POST':
        try:
            # Pega os dados do formulário
            nota1 = float(request.form.get('nota1', 0))
            nota2 = float(request.form.get('nota2', 0))
            nota3 = float(request.form.get('nota3', 0))
            nota4 = float(request.form.get('nota4', 0))
            
            # Valida se as notas estão entre 0 e 10
            notas_validas = all(0 <= nota <= 10 for nota in [nota1, nota2, nota3, nota4])
            
            if not notas_validas:
                return render_template('index.html', 
                                     resultado=True, 
                                     media="N/A", 
                                     situacao="❌ Erro: Notas devem estar entre 0 e 10",
                                     total="N/A")
            
            # Cálculos
            total = nota1 + nota2 + nota3 + nota4
            media = total / 4
            
            # Lógica de situação
            if media >= 7.0:
                situacao = "✅ Aprovado com Louvor"
            elif media >= 6.0:
                situacao = "📊 Aprovado"
            elif media >= 5.0:
                situacao = "⚠️ Recuperação"
            else:
                situacao = "❌ Reprovado"
            
            # Passar os valores para manter no formulário
            return render_template('index.html', 
                                 resultado=True, 
                                 media=f"{media:.2f}",
                                 situacao=situacao,
                                 total=f"{total:.2f}",
                                 nota1=f"{nota1:.1f}",
                                 nota2=f"{nota2:.1f}",
                                 nota3=f"{nota3:.1f}",
                                 nota4=f"{nota4:.1f}")
            
        except (ValueError, TypeError):
            return render_template('index.html', 
                                 resultado=True, 
                                 media="N/A", 
                                 situacao="❌ Erro: Digite apenas números válidos",
                                 total="N/A")

if __name__ == '__main__':
    app.run(debug=True)