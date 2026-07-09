Netlify 用 完成版パッケージです。

【今回の反映内容】
- ログイン画面の左側説明パネルを削除し、1カラムのログイン画面に変更
- ログイン → シミュレーター保護ページ → マイページ → 管理画面の流れを実装
- 施工店マイページから Stripe Customer Portal に遷移する関数を同梱
- Stripe webhook で max_users を更新する関数を同梱
- /admin/companies を簡易 Basic 認証つきで実装

【使い方】
1. このZIPを解凍します。
2. 中身一式を GitHub リポジトリのルートに置きます。
3. Netlify で GitHub 連携デプロイします。
4. 公開後、/ でログイン画面、/simulator/ で保護ページ、/mypage/ で施工店マイページ、/admin/companies/ で管理一覧が開きます。

【デモログイン】
- 管理者: owner@sakura-paint.example / demo1234 / tenant_admin / sakura-paint
- 営業: sales1@sakura-paint.example / demo1234 / end_user / sakura-paint

【Netlify 環境変数】
- STRIPE_SECRET_KEY
- STRIPE_WEBHOOK_SECRET
- STRIPE_RETURN_URL
- STRIPE_PORTAL_FALLBACK_URL
- ADMIN_BASIC_USER
- ADMIN_BASIC_PASS
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- STRIPE_CUSTOMER_SAKURA
- STRIPE_CUSTOMER_AOZORA

【実装前提】
- 現在は demo モードで動作します。Firebase Auth または Supabase Auth 本番接続は assets/config.js とフロント認証処理を差し替えてください。
- Stripe の customer.subscription.updated を webhook で受け、companies テーブルの max_users と stripe_status を更新する前提です。
- 売上や決済成否は Stripe ダッシュボード運用前提のため、自前の売上集計画面は入れていません。
