#!/bin/bash

echo "🚀 Iniciando MENSURA OS 2.1 — Sistema Lean de Construção"
echo "────────────────────────────────────────────────────────"
echo ""

# Verificar se o banco de dados precisa ser inicializado
if [ ! -f "data/mensura.db" ]; then
  echo "📦 Inicializando banco de dados..."
  node server/init-db.js
  echo ""
  echo "📝 Populando dados de teste (P&G)..."
  node server/teste-dados.js
  echo ""
fi

echo "✅ Sistema pronto!"
echo ""
echo "🔗 URLs:"
echo "  Frontend: http://localhost:5173"
echo "  Backend:  http://localhost:3001"
echo "  API Docs: http://localhost:3001/api/health"
echo ""
echo "⚙️  Iniciando servidor e frontend..."
echo ""

npm run dev
