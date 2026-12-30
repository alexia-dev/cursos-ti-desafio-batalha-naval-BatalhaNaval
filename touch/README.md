# Batalha Naval — edição touch

Port responsivo mantido separado da implementação acadêmica original. Android: Capacitor (MIT), Windows: Electron (MIT) e electron-builder; bundle esbuild (MIT). Regras e dados derivados do jogo original do repositório.

npm install && npm test && npm run build

Android: npx cap add android && npx cap sync android && cd android && ./gradlew assembleDebug
Windows: npx electron-builder --win nsis --x64 --publish never

Sem serviços pagos, internet não necessária para jogar. APK de teste assinado com chave debug.