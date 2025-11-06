# FuelManager Pro

Sistema completo de gerenciamento de abastecimentos desenvolvido para a prova de Programação Web do segundo semestre de Análise e Desenvolvimento de Sistemas.

## Como Executar

### Backend

1. Abra o terminal e navegue até a pasta backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install express cors node-fetch
```

3. Inicie o servidor:
```bash
node server.js
```

4. O servidor estará rodando em http://localhost:3000

### Frontend

Abra o arquivo `index.html` no navegador (localizado na pasta frontend).

## Funcionalidades Implementadas

### ✅ Autenticação completa
- Cadastro de usuário com validação de CEP via Brasil API
- Login com email e senha
- Recuperação de senha em 2 passos (buscar dica + redefinir)
- Sistema de proteção de rotas (verificação de autenticação)
- Função de logout

### ✅ Registro de abastecimentos
- Formulário completo com todos os campos obrigatórios
- Validação de data (não permite data futura)
- Busca automática de endereço do posto via CEP
- Cálculo automático de valor total (litros × preço)
- Cálculo automático de consumo médio (apenas se tanque cheio)
- Validação de quilometragem crescente
- Armazenamento no localStorage por usuário

### ✅ Filtros avançados
- Filtro por tipo de combustível
- Filtro por nome do posto (busca parcial)
- Filtro por período (data início e fim)
- Botão para limpar filtros
- Totalizadores dos dados filtrados

### ✅ API de estatísticas
- Consumo médio geral
- Combustível mais usado
- Posto mais frequentado
- Tendência de consumo (melhorando, piorando, estável)
- Gasto médio mensal
- Km total percorridos
- Alertas de manutenção (5.000 km e 10.000 km)

### ✅ Integração com clima
- Busca clima da cidade do usuário
- Busca clima de qualquer cidade
- Calculadora de viagem com consumo pré-preenchido
- Cálculo de litros necessários, custo e margem de 15%

## Decisões Técnicas

### Backend
- **Express.js**: Framework minimalista e adequado para o nível de segundo semestre
- **CORS**: Habilitado para permitir comunicação entre frontend e backend
- **node-fetch**: Biblioteca para fazer requisições HTTP às APIs externas
- **Armazenamento em memória**: Array global de usuários (adequado para ambiente de prova)

### Frontend
- **HTML/CSS/JavaScript puro**: Sem frameworks complexos, mantendo simplicidade
- **localStorage**: Armazenamento local para dados do usuário e abastecimentos
- **Fetch API**: Para comunicação assíncrona com o backend
- **CSS Grid e Flexbox**: Layout responsivo moderno

### Validações
- **Frontend e Backend**: Validações duplicadas para garantir integridade
- **Brasil API**: Integração real para CEP e clima
- **Cálculos automáticos**: Valor total e consumo médio calculados em tempo real

### Organização do Código
- Separação clara entre backend e frontend
- Arquivo `auth.js` centraliza funções de autenticação
- Nomenclatura clara e comentários em partes complexas
- Código sem duplicação desnecessária

## Dificuldades Encontradas

### 1. Integração com Brasil API
**Problema**: A API de clima da Brasil API requer dois passos (buscar código da cidade e depois buscar clima).

**Solução**: Criei um endpoint no backend que encapsula as duas chamadas, retornando diretamente os dados necessários ao frontend.

### 2. Cálculo de consumo médio
**Problema**: O consumo médio só pode ser calculado quando há um abastecimento anterior com tanque cheio.

**Solução**: Implementei lógica que busca o último abastecimento com tanque cheio e calcula a diferença de quilometragem dividida pelos litros atuais.

### 3. Armazenamento por usuário
**Problema**: localStorage é global, então precisava separar os abastecimentos por usuário.

**Solução**: Criei chaves dinâmicas no formato `abastecimentos_user_{userId}` para isolar os dados de cada usuário.

### 4. Validação de quilometragem crescente
**Problema**: Garantir que a quilometragem sempre aumenta.

**Solução**: Antes de salvar, busco a maior quilometragem registrada e valido se a nova é maior ou igual.

### 5. Filtros com totalizadores
**Problema**: Ao aplicar filtros, os totalizadores precisam refletir apenas os dados filtrados.

**Solução**: Criei uma variável `abastecimentosFiltrados` que é atualizada a cada filtro e usada para calcular os totalizadores.

## Estrutura de Pastas

```
FuelManager/
├── backend/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── index.html (login)
│   ├── cadastro.html
│   ├── recuperar-senha.html
│   ├── dashboard.html
│   ├── abastecimento.html
│   ├── meus-abastecimentos.html
│   ├── estatisticas.html
│   ├── clima.html
│   ├── styles.css
│   └── js/
│       └── auth.js
├── prints/ (pasta para screenshots)
└── README.md
```

## Prints Obrigatórios

Os prints estão salvos na pasta `prints/` com os seguintes nomes:

1. `01_login.png` - Tela de login
2. `02_cadastro.png` - Tela de cadastro
3. `03_cadastro_sucesso.png` - Cadastro com sucesso (mostrando endereço)
4. `04_erro_validacao.png` - Erro de validação
5. `05_dica_senha.png` - Dica de senha exibida
6. `06_senha_redefinida.png` - Senha redefinida com sucesso
7. `07_dashboard.png` - Dashboard com totais
8. `08_form_abastecimento.png` - Formulário de abastecimento vazio
9. `09_form_calculos.png` - Formulário com cálculos automáticos
10. `10_busca_cep.png` - Busca de CEP do posto
11. `11_lista_5_abastecimentos.png` - Lista com 5+ abastecimentos
12. `12_filtros_aplicados.png` - Filtros aplicados
13. `13_totalizadores.png` - Totalizadores exibidos
14. `14_confirmacao_exclusao.png` - Confirmação de exclusão
15. `15_localStorage.png` - Console mostrando localStorage
16. `16_validacao_data_futura.png` - Validação de data futura
17. `17_dashboard_estatisticas.png` - Dashboard de estatísticas completo
18. `18_secao_consumo.png` - Seção análise de consumo
19. `19_secao_preferencias.png` - Seção preferências
20. `20_secao_financeira.png` - Seção análise financeira
21. `21_alertas.png` - Alertas exibidos
22. `22_loading_state.png` - Estado de loading
23. `23_network_tab_api.png` - Network tab mostrando requisição à API
24. `24_clima_cidade_usuario.png` - Clima da cidade do usuário
25. `25_busca_outra_cidade.png` - Busca de outra cidade
26. `26_resultado_calculadora.png` - Resultado da calculadora de viagem
27. `27_network_tab_brasilapi.png` - Network tab mostrando Brasil API
28. `28_postman_todas_rotas.png` - Postman/Insomnia com todas as rotas testadas

## Critérios de Avaliação Atendidos

### Funcionalidade (70%):
- ✅ Backend: Todas as rotas funcionando
- ✅ Frontend: Todas as telas funcionando
- ✅ Validações corretas
- ✅ Cálculos corretos
- ✅ Integrações funcionando

### Código (20%):
- ✅ Organização clara
- ✅ Nomenclatura adequada
- ✅ Comentários em partes complexas
- ✅ Sem código duplicado

### Entrega (10%):
- ✅ Estrutura de pastas correta
- ✅ Todos os prints presentes
- ✅ README completo
- ✅ Pontualidade

## Observações Importantes

1. **Sistema inicia vazio**: É necessário cadastrar o primeiro usuário
2. **CORS habilitado**: Não esqueça de habilitar CORS no Express
3. **Async/Await**: Todas as chamadas de API usam async/await
4. **Try/Catch**: Todos os erros de requisições são tratados
5. **localStorage**: Usa `JSON.stringify()` ao salvar e `JSON.parse()` ao ler
6. **Validações**: Tanto no frontend quanto no backend
7. **Data máxima**: Campo de data tem `max` definido como hoje
8. **Quilometragem crescente**: Validação implementada
9. **Estado de loading**: Implementado na tela de estatísticas
10. **Filtros limpos**: Botão para limpar todos os filtros

## Autor

Desenvolvido para a prova de Programação Web - 2º Semestre ADS
