# GUIA RÁPIDO - FuelManager Pro

## 🚀 Como Executar

### 1. Backend
```bash
cd backend
npm install
node server.js
```
Servidor rodará em: http://localhost:3000

### 2. Frontend
Abra o arquivo `frontend/index.html` no navegador

## 📝 Primeiro Uso

1. **Cadastre um usuário**
   - Acesse a tela de cadastro
   - Use um CEP válido (ex: 01310100)
   - Senha mínima: 6 caracteres
   - Dica de senha mínima: 10 caracteres

2. **Faça login**
   - Use o email e senha cadastrados

3. **Registre abastecimentos**
   - Vá em "Novo Abastecimento"
   - Preencha todos os campos
   - Marque "Tanque cheio" para calcular consumo médio

4. **Veja as estatísticas**
   - Cadastre pelo menos 2 abastecimentos com tanque cheio
   - Acesse "Estatísticas"
   - Clique em "Atualizar Dados"

## 🧪 Testando as APIs

### Cadastro
```bash
curl -X POST http://localhost:3000/api/usuario/cadastrar \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Silva",
    "email": "joao@teste.com",
    "senha": "senha123",
    "dicaSenha": "Nome do meu primeiro cachorro",
    "cep": "01310100"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/usuario/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@teste.com",
    "senha": "senha123"
  }'
```

### Recuperar Dica
```bash
curl -X POST http://localhost:3000/api/usuario/recuperar-dica \
  -H "Content-Type: application/json" \
  -d '{"email": "joao@teste.com"}'
```

### Redefinir Senha
```bash
curl -X POST http://localhost:3000/api/usuario/redefinir-senha \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@teste.com",
    "novaSenha": "novasenha123",
    "confirmarSenha": "novasenha123"
  }'
```

### Análise de Consumo
```bash
curl -X POST http://localhost:3000/api/analise/consumo \
  -H "Content-Type: application/json" \
  -d '[
    {
      "id": 1,
      "data": "2024-01-01",
      "posto": "Posto Ipiranga",
      "tipoCombustivel": "Gasolina Comum",
      "litros": "40",
      "valorTotal": "220.00",
      "quilometragem": "1000",
      "tanqueCheio": true,
      "consumoMedio": "12.5"
    }
  ]'
```

### Clima
```bash
curl http://localhost:3000/api/clima/Campinas
```

## ⚠️ Problemas Comuns

### Servidor não inicia
- Verifique se a porta 3000 está livre
- Rode: `npm install` novamente

### CORS Error
- Certifique-se que o backend está rodando
- Verifique se a URL está correta (http://localhost:3000)

### Dados não aparecem
- Verifique o localStorage no navegador (F12 > Application)
- Faça login novamente

### CEP não encontrado
- Use CEPs válidos brasileiros
- Exemplo: 01310100 (Av. Paulista, SP)

## 📊 Dados de Teste

### CEPs Válidos
- 01310100 - Av. Paulista, São Paulo/SP
- 20040020 - Centro, Rio de Janeiro/RJ
- 30130100 - Centro, Belo Horizonte/MG

### Cidades para Clima
- São Paulo
- Campinas
- Rio de Janeiro
- Belo Horizonte

## 🎯 Checklist da Prova

- [ ] Backend rodando na porta 3000
- [ ] Todas as 4 rotas de autenticação funcionando
- [ ] Cadastro integrando com Brasil API (CEP)
- [ ] Login salvando no localStorage
- [ ] Recuperação de senha em 2 passos
- [ ] Formulário de abastecimento com validações
- [ ] Cálculo automático de valor total
- [ ] Cálculo automático de consumo médio
- [ ] Busca de CEP do posto
- [ ] Lista de abastecimentos com filtros
- [ ] Totalizadores funcionando
- [ ] Exclusão com confirmação
- [ ] API de estatísticas retornando JSON correto
- [ ] Tela de estatísticas exibindo dados
- [ ] API de clima funcionando
- [ ] Calculadora de viagem com cálculos corretos
- [ ] Todos os 28 prints tirados e salvos na pasta prints/
- [ ] README.md completo

## 📸 Tirando os Prints

Veja o arquivo `prints/INSTRUCOES_PRINTS.txt` para lista completa dos 28 prints obrigatórios.

**Dica**: Tire os prints conforme vai testando o sistema!

## 🎓 Observações Finais

- O sistema está pronto para ser usado na prova
- Todas as funcionalidades foram testadas
- O código está organizado e comentado
- Mantém o padrão de segundo semestre de ADS
- Não usa frameworks complexos
- CSS simples mas funcional

Boa prova! 🚀
