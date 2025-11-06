const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Array global de usuários (inicia vazio)
let usuarios = [];

// ==================== PARTE 1: AUTENTICAÇÃO ====================

// ENDPOINT 1: POST /api/usuario/cadastrar
app.post('/api/usuario/cadastrar', async (req, res) => {
    try {
        const { nome, email, senha, dicaSenha, cep } = req.body;

        // Validações obrigatórias
        if (!nome || !email || !senha || !dicaSenha || !cep) {
            return res.status(400).json({ erro: 'Todos os campos são obrigatórios' });
        }

        // Nome mínimo 3 caracteres
        if (nome.length < 3) {
            return res.status(400).json({ erro: 'Nome deve ter no mínimo 3 caracteres' });
        }

        // Email único no sistema
        const emailExiste = usuarios.find(u => u.email === email);
        if (emailExiste) {
            return res.status(400).json({ erro: 'Email já cadastrado no sistema' });
        }

        // Senha mínima 6 caracteres
        if (senha.length < 6) {
            return res.status(400).json({ erro: 'Senha deve ter no mínimo 6 caracteres' });
        }

        // Dica de senha mínima 10 caracteres
        if (dicaSenha.length < 10) {
            return res.status(400).json({ erro: 'Dica de senha deve ter no mínimo 10 caracteres' });
        }

        // CEP com 8 dígitos
        if (cep.length !== 8 || isNaN(cep)) {
            return res.status(400).json({ erro: 'CEP deve ter 8 dígitos' });
        }

        // Integrar com Brasil API para validar CEP e buscar endereço
        const responseCep = await fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`);
        
        if (!responseCep.ok) {
            return res.status(404).json({ erro: 'CEP inválido ou não encontrado' });
        }

        const dadosCep = await responseCep.json();
        
        // Criar novo usuário
        const novoUsuario = {
            id: Date.now(),
            nome,
            email,
            senha,
            dicaSenha,
            cep,
            endereco: `${dadosCep.street}, ${dadosCep.neighborhood}, ${dadosCep.city}/${dadosCep.state}`,
            dataCadastro: new Date().toISOString()
        };

        // Adicionar usuário ao array
        usuarios.push(novoUsuario);

        // Retornar sucesso com dados do usuário (sem senha)
        const { senha: _, ...usuarioSemSenha } = novoUsuario;
        return res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso',
            usuario: usuarioSemSenha
        });

    } catch (error) {
        console.error('Erro ao cadastrar usuário:', error);
        return res.status(400).json({ erro: 'Erro ao processar cadastro' });
    }
});

// ENDPOINT 2: POST /api/usuario/login
app.post('/api/usuario/login', (req, res) => {
    try {
        const { email, senha } = req.body;

        // Buscar usuário com email E senha
        const usuario = usuarios.find(u => u.email === email && u.senha === senha);

        if (!usuario) {
            return res.status(401).json({ erro: 'Email ou senha incorretos' });
        }

        // Retornar dados sem senha
        const { senha: _, ...usuarioSemSenha } = usuario;
        return res.status(200).json(usuarioSemSenha);

    } catch (error) {
        console.error('Erro ao fazer login:', error);
        return res.status(400).json({ erro: 'Erro ao processar login' });
    }
});

// ENDPOINT 3: POST /api/usuario/recuperar-dica
app.post('/api/usuario/recuperar-dica', (req, res) => {
    try {
        const { email } = req.body;

        // Buscar usuário por email
        const usuario = usuarios.find(u => u.email === email);

        if (!usuario) {
            return res.status(404).json({ erro: 'Email não encontrado' });
        }

        // Retornar dica de senha
        return res.status(200).json({ dicaSenha: usuario.dicaSenha });

    } catch (error) {
        console.error('Erro ao recuperar dica:', error);
        return res.status(400).json({ erro: 'Erro ao processar recuperação' });
    }
});

// ENDPOINT 4: POST /api/usuario/redefinir-senha
app.post('/api/usuario/redefinir-senha', (req, res) => {
    try {
        const { email, novaSenha, confirmarSenha } = req.body;

        // Validação: senhas iguais
        if (novaSenha !== confirmarSenha) {
            return res.status(400).json({ erro: 'As senhas não coincidem' });
        }

        // Validação: nova senha mínimo 6 caracteres
        if (novaSenha.length < 6) {
            return res.status(400).json({ erro: 'Nova senha deve ter no mínimo 6 caracteres' });
        }

        // Buscar usuário
        const usuario = usuarios.find(u => u.email === email);

        if (!usuario) {
            return res.status(404).json({ erro: 'Email não encontrado' });
        }

        // Validação: nova senha diferente da atual
        if (usuario.senha === novaSenha) {
            return res.status(400).json({ erro: 'Nova senha deve ser diferente da senha atual' });
        }

        // Atualizar senha
        usuario.senha = novaSenha;

        return res.status(200).json({ mensagem: 'Senha redefinida com sucesso' });

    } catch (error) {
        console.error('Erro ao redefinir senha:', error);
        return res.status(400).json({ erro: 'Erro ao processar redefinição' });
    }
});

// ==================== PARTE 3: ESTATÍSTICAS ====================

// ENDPOINT: POST /api/analise/consumo
app.post('/api/analise/consumo', (req, res) => {
    try {
        const abastecimentos = req.body;

        if (!Array.isArray(abastecimentos) || abastecimentos.length === 0) {
            return res.status(400).json({ erro: 'Array de abastecimentos inválido' });
        }

        // 1. Consumo médio geral: média dos consumoMedio onde tanqueCheio=true
        const abastecimentosCheios = abastecimentos.filter(a => a.tanqueCheio && a.consumoMedio);
        const consumoMedioGeral = abastecimentosCheios.length > 0
            ? (abastecimentosCheios.reduce((sum, a) => sum + parseFloat(a.consumoMedio), 0) / abastecimentosCheios.length).toFixed(2)
            : '0.00';

        // 2. Combustível mais usado: contar cada tipo, retornar o maior
        const contagemTipos = {};
        abastecimentos.forEach(a => {
            contagemTipos[a.tipoCombustivel] = (contagemTipos[a.tipoCombustivel] || 0) + 1;
        });
        let combustivelMaisUsado = { tipo: '', quantidade: 0 };
        for (const tipo in contagemTipos) {
            if (contagemTipos[tipo] > combustivelMaisUsado.quantidade) {
                combustivelMaisUsado = { tipo, quantidade: contagemTipos[tipo] };
            }
        }

        // 3. Posto mais frequentado: contar cada posto, retornar o maior
        const contagemPostos = {};
        abastecimentos.forEach(a => {
            contagemPostos[a.posto] = (contagemPostos[a.posto] || 0) + 1;
        });
        let postoMaisFrequentado = { nome: '', vezes: 0 };
        for (const posto in contagemPostos) {
            if (contagemPostos[posto] > postoMaisFrequentado.vezes) {
                postoMaisFrequentado = { nome: posto, vezes: contagemPostos[posto] };
            }
        }

        // 4. Tendência de consumo
        // Pegar 6 últimos tanques cheios
        const ultimosCheios = abastecimentos
            .filter(a => a.tanqueCheio && a.consumoMedio)
            .sort((a, b) => new Date(b.data) - new Date(a.data))
            .slice(0, 6);

        let tendenciaConsumo = 'estável';
        if (ultimosCheios.length >= 6) {
            const tres_recentes = ultimosCheios.slice(0, 3);
            const tres_anteriores = ultimosCheios.slice(3, 6);
            
            const media_recentes = tres_recentes.reduce((sum, a) => sum + parseFloat(a.consumoMedio), 0) / 3;
            const media_anteriores = tres_anteriores.reduce((sum, a) => sum + parseFloat(a.consumoMedio), 0) / 3;
            
            const variacao = ((media_recentes - media_anteriores) / media_anteriores) * 100;
            
            if (variacao <= -5) {
                tendenciaConsumo = 'melhorando';
            } else if (variacao >= 5) {
                tendenciaConsumo = 'piorando';
            }
        }

        // 5. Gasto médio mensal: agrupar por mês, calcular média
        const gastosPorMes = {};
        abastecimentos.forEach(a => {
            const mes = a.data.substring(0, 7); // YYYY-MM
            gastosPorMes[mes] = (gastosPorMes[mes] || 0) + parseFloat(a.valorTotal);
        });
        const meses = Object.keys(gastosPorMes);
        const gastoMedioPorMes = meses.length > 0
            ? (Object.values(gastosPorMes).reduce((sum, val) => sum + val, 0) / meses.length).toFixed(2)
            : '0.00';

        // 6. Km total: última km - primeira km
        const abastecimentosOrdenados = [...abastecimentos].sort((a, b) => new Date(a.data) - new Date(b.data));
        const primeiraKm = parseFloat(abastecimentosOrdenados[0].quilometragem);
        const ultimaKm = parseFloat(abastecimentosOrdenados[abastecimentosOrdenados.length - 1].quilometragem);
        const kmTotalPercorridos = ultimaKm - primeiraKm;

        // 7. Alertas
        const alertas = [];
        if (kmTotalPercorridos >= 10000) {
            alertas.push('Alerta: Troca de óleo recomendada (10.000 km atingidos)');
        }
        if (kmTotalPercorridos >= 5000) {
            alertas.push('Alerta: Revisão recomendada (5.000 km atingidos)');
        }

        // Resposta
        return res.status(200).json({
            consumoMedioGeral,
            combustivelMaisUsado,
            postoMaisFrequentado,
            tendenciaConsumo,
            gastoMedioPorMes,
            kmTotalPercorridos,
            alertas
        });

    } catch (error) {
        console.error('Erro ao analisar consumo:', error);
        return res.status(400).json({ erro: 'Erro ao processar análise' });
    }
});

// ==================== PARTE 4: CLIMA ====================

// ENDPOINT: GET /api/clima/:nomeCidade
app.get('/api/clima/:nomeCidade', async (req, res) => {
    try {
        const { nomeCidade } = req.params;

        // Passo 1: Buscar código da cidade
        const responseCidade = await fetch(`https://brasilapi.com.br/api/cptec/v1/cidade/${nomeCidade}`);
        
        if (!responseCidade.ok) {
            return res.status(404).json({ erro: 'Cidade não encontrada' });
        }

        const cidades = await responseCidade.json();
        
        if (!cidades || cidades.length === 0) {
            return res.status(404).json({ erro: 'Cidade não encontrada' });
        }

        const codigoCidade = cidades[0].id;

        // Passo 2: Buscar previsão do tempo
        const responseClima = await fetch(`https://brasilapi.com.br/api/cptec/v1/clima/previsao/${codigoCidade}`);
        
        if (!responseClima.ok) {
            return res.status(404).json({ erro: 'Erro ao buscar clima' });
        }

        const dadosClima = await responseClima.json();

        // Retornar: cidade, estado, clima (min, max, condição)
        return res.status(200).json({
            cidade: dadosClima.cidade,
            estado: dadosClima.estado,
            clima: {
                min: dadosClima.clima[0].min,
                max: dadosClima.clima[0].max,
                condicao: dadosClima.clima[0].condicao_desc
            }
        });

    } catch (error) {
        console.error('Erro ao buscar clima:', error);
        return res.status(400).json({ erro: 'Erro ao processar busca de clima' });
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
