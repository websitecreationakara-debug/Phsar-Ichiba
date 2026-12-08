import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

// Customers are Japanese-speaking; storefront defaults to Japanese with an
// English toggle. Staff-facing UI (when built) should default to English
// instead, since staff read English, not Japanese or Khmer.
export type Locale = "ja" | "en";

export const LOCALES: { code: Locale; label: string }[] = [
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" },
];

// Categories only have one customer-facing name field (Japanese, from the
// WooCommerce import) plus an admin-only `name_en`. Reuse `name_en` for the
// storefront's English mode too, falling back to the Japanese name when a
// category hasn't been translated yet.
export function localizedCategoryName(
  c: { name: string; name_en?: string | null },
  locale: Locale,
): string {
  return locale === "en" ? c.name_en || c.name : c.name;
}

// Falls back to the Japanese field when no English translation is set —
// matches localizedCategoryName's pattern for hero slide text.
export function localizedHeroField(ja: string | null, en: string | null | undefined, locale: Locale): string | null {
  return locale === "en" ? en || ja : ja;
}

// Same pattern again for product titles — `title_en` was originally added for
// staff-facing order alerts only, but it doubles as the storefront's English
// translation, falling back to the Japanese title when unset.
export function localizedProductTitle(
  p: { title: string; title_en?: string | null },
  locale: Locale,
): string {
  return locale === "en" ? p.title_en || p.title : p.title;
}

// Descriptions follow the same fallback: English mode shows `description_en`
// when the admin has set (or auto-translated) one, otherwise the Japanese text.
export function localizedProductDescription(
  p: { description: string | null; description_en?: string | null },
  locale: Locale,
): string | null {
  return locale === "en" ? p.description_en || p.description : p.description;
}

const ja = {
  "root.title": "プサール・イチバ — フレッシュマーケット",
  "root.description": "新鮮な野菜・果物・日用食品を毎日収穫し、迅速にお届けします。",

  "bar.delivery": "毎週火曜日は定休日です（水〜月は16時までのご注文で当日配送）。",

  "nav.searchPlaceholder": "野菜、果物などを検索…",
  "nav.all": "すべて",
  "nav.wishlist": "お気に入り",
  "nav.account": "アカウント",

  "wishlist.title": "お気に入り",
  "wishlist.itemsSaved": "{count}点保存済み",
  "wishlist.empty": "お気に入りは空です",
  "wishlist.emptySub": "気になる商品をお気に入りに保存しましょう。",
  "nav.cart": "カート",
  "nav.allProducts": "すべての商品",

  "home.shopByCategory": "カテゴリーから探す",
  "home.onSale": "今週のセール",
  "home.freshPicks": "新鮮なおすすめ商品",
  "home.seeAll": "すべて見る",

  "shop.allProducts": "すべての商品",
  "shop.resultsFor": "「{q}」の検索結果",
  "shop.loading": "読み込み中…",
  "shop.itemCount": "{n}件の商品",
  "shop.categories": "カテゴリー",
  "shop.noProducts": "商品が見つかりませんでした。",
  "shop.noProductsFor": "「{q}」に該当する商品が見つかりませんでした。",
  "shop.filters": "絞り込み",
  "shop.clearAll": "すべてクリア",
  "shop.search": "検索",
  "shop.price": "価格",
  "shop.offers": "オファー",
  "shop.onSaleOnly": "セール中のみ",
  "shop.sort": "並び替え",
  "shop.sort.featured": "おすすめ順",
  "shop.sort.priceAsc": "価格が安い順",
  "shop.sort.priceDesc": "価格が高い順",
  "shop.sort.rating": "評価が高い順",
  "shop.noProductsSub": "フィルターを調整してみてください。",
  "shop.clearFilters": "フィルターをクリア",
  "shop.showResults": "{n}件を表示",

  "product.breadcrumbShop": "ショップ",
  "product.notFound": "商品が見つかりません。",
  "product.backToShop": "ショップに戻る",
  "product.ratings": "({n}件の評価)",
  "product.chooseSize": "サイズを選択",
  "product.addToBasket": "カートに追加",
  "product.soldOut": "売り切れ",
  "product.priceUnavailable": "価格未設定",
  "product.selectSize": "サイズを選択してください",
  "product.rateThis": "この商品を評価する",
  "product.signInToRate": "ログインして評価する",
  "product.signIn": "ログイン",
  "product.addToCartAria": "{title}をカートに追加",
  "product.fromPrice": "{price}〜",

  "cart.count": "カート ({n})",
  "cart.empty": "カートは空です",
  "cart.emptySub": "新鮮な野菜や果物がすぐそこに。",
  "cart.startShopping": "買い物を始める",
  "cart.viewBasket": "カートを見る",
  "cart.title": "カート",
  "cart.orderSummary": "注文内容",
  "cart.subtotal": "小計",
  "cart.deliveryFeeNotice": "配送料 $1.50 がチェックアウト時に加算されます。",
  "cart.total": "合計",
  "cart.priceEach": "単価 {price}",
  "cart.proceedToCheckout": "レジに進む",

  "checkout.title": "ご注文手続き",
  "checkout.deliveryDetails": "配送先情報",
  "checkout.savedAddresses": "保存済みの住所",
  "checkout.newAddress": "+ 新しい住所",
  "checkout.fullName": "お名前",
  "checkout.email": "メールアドレス",
  "checkout.phone": "電話番号",
  "checkout.phonePlaceholder": "+855 12 345 678",
  "checkout.customerNumber": "お客様番号",
  "checkout.customerNumberPlaceholder": "お客様番号を入力してください",
  "checkout.address": "住所",
  "checkout.addressPlaceholder": "住所を入力",
  "checkout.pinLocation": "位置を指定",
  "checkout.locating": "位置情報を取得中…",
  "checkout.pinned": "位置指定済み",
  "checkout.viewOnMap": "位置を指定しました — 地図で確認",
  "checkout.dragPinHint": "ピンをドラッグするか地図をタップして正確な位置を指定できます。",
  "checkout.city": "市区町村",
  "checkout.saveAddress": "この住所を保存する",
  "checkout.guestSavedOnDevice": "ご入力内容はこの端末に保存され、次回は自動入力されます。",
  "checkout.guestSignInForMore": "ログインすると住所録に保存できます",
  "checkout.fulfillmentMethod": "受け取り方法",
  "checkout.delivery": "配送",
  "checkout.pickup": "店舗受け取り",
  "checkout.pickupNote": "店舗でお受け取りいただけます。配送先住所の入力は不要です。",
  "checkout.closedTuesdayNote": "※ご注意：毎週火曜日は定休日のため、配送および店頭受取はお休みしております。火曜日のご注文は水曜日以降のお届けとなります。",
  "checkout.today": "本日",
  "checkout.tomorrow": "明日",
  "checkout.deliveryTime": "配送時間",
  "checkout.asap": "できるだけ早く",
  "checkout.schedule": "日時を指定（予約）",
  "checkout.pickASlot": "配送時間を選択してください。",
  "checkout.paymentMethod": "お支払い方法",
  "checkout.cod": "QR決済（KHQR）",
  "checkout.codDesc": "商品到着時にQRコード経由でお支払いください",
  "checkout.cashOnPickup": "店頭払い",
  "checkout.cashOnPickupDesc": "店舗でお受け取りの際に現金でお支払いください。",
  "checkout.promoCode": "プロモコード",
  "checkout.apply": "適用",
  "checkout.remove": "削除",
  "checkout.discount": "割引",
  "checkout.shipping": "配送料",
  "checkout.placeOrder": "注文を確定する — {total}",
  "checkout.placingOrder": "注文処理中…",
  "checkout.pastTime": "その配送時間はすでに過ぎています。別の時間を選んでください。",
  "checkout.locationUnsupported": "この端末では位置情報を利用できません。",
  "checkout.locationDenied": "位置情報の利用が拒否されました。住所を直接入力してください。",
  "checkout.locationError": "位置情報を取得できませんでした。もう一度お試しください。",
  "checkout.locationSuccess": "位置を指定しました。住所を自動入力しました。",
  "checkout.emptyCart": "カートが空です",
  "checkout.continueShopping": "買い物を続ける",

  "notFound.title": "ページが見つかりません",
  "notFound.sub": "お探しのページは存在しないか、移動した可能性があります。",
  "notFound.backHome": "トップページへ戻る",

  "thankyou.thanks": "ありがとうございます{name}！",
  "thankyou.placed": "ご注文を承りました。",
  "thankyou.emailNotice": "確認メールを間もなくお送りします。",
  "thankyou.contactNotice": "確認のご連絡を差し上げます。",
  "thankyou.orderRef": "注文番号",
  "thankyou.invoice": "請求書をダウンロード",
  "thankyou.continueShopping": "買い物を続ける",

  "account.welcomeBack": "おかえりなさい",
  "account.createAccount": "アカウントを作成",
  "account.signInSub": "ログインして注文状況の確認やお気に入りの保存ができます。",
  "account.signUpSub": "会員登録でよりスムーズにお買い物いただけます。",
  "account.fullName": "お名前",
  "account.email": "メールアドレス",
  "account.password": "パスワード",
  "account.pleaseWait": "処理中…",
  "account.signIn": "ログイン",
  "account.createAccountBtn": "アカウント作成",
  "account.noAccount": "アカウントをお持ちでない方は ",
  "account.haveAccount": "すでにアカウントをお持ちの方は ",
  "account.signUp": "新規登録",
  "account.signOut": "ログアウト",
  "account.continueWithGoogle": "Googleでログイン",
  "account.orDivider": "または",
  "account.verifyTitle": "メールアドレスを確認",
  "account.verifySub": "{email} に送信された6桁のコードを入力してください。",
  "account.twoFactorTitle": "二段階認証",
  "account.twoFactorSub": "認証アプリに表示されている6桁のコードを入力してください。",
  "account.twoFactorCode": "認証コード",
  "account.twoFactorVerifyBtn": "確認して続行",
  "account.securityTitle": "セキュリティ",
  "account.twoFactorManageDesc": "サインイン時に認証アプリのコードを要求します。",
  "account.verificationCode": "認証コード",
  "account.verifyBtn": "メールを確認",
  "account.verifying": "確認中…",
  "account.resendCode": "コードを再送信",
  "account.useDifferentEmail": "別のメールアドレスを使用",
  "account.forgotPassword": "パスワードをお忘れですか？",
  "account.resetTitle": "パスワードをリセット",
  "account.resetSub": "アカウントのメールアドレスを入力すると、6桁のコードをお送りします。",
  "account.sendResetCode": "リセットコードを送信",
  "account.sending": "送信中…",
  "account.backToSignIn": "ログインに戻る",
  "account.resetVerifyTitle": "新しいパスワードを設定",
  "account.resetVerifySub": "{email} に送信された6桁のコードと新しいパスワードを入力してください。",
  "account.newPassword": "新しいパスワード",
  "account.resetBtn": "パスワードをリセット",
  "account.resetting": "リセット中…",
  "account.title": "アカウント",
  "account.profile": "プロフィール",
  "account.displayName": "表示名",
  "account.emailLocked": "メールアドレスはこちらから変更できません。変更が必要な場合はお問い合わせください。",
  "account.saving": "保存中…",
  "account.saveChanges": "変更を保存",
  "account.currentPassword": "現在のパスワード",
  "account.confirmNewPassword": "新しいパスワード（確認）",
  "account.passwordHint": "8文字以上で入力してください。",
  "account.updating": "更新中…",
  "account.changePassword": "パスワードを変更",
  "account.googleOnlyNotice": "Googleでログインしています。パスワードを設定するとメールアドレスでもログインできるようになります。確認のため {email} にコードをお送りします。",
  "account.sendCodeToSetPassword": "パスワード設定用のコードを送信",
  "account.enterCodeSentTo": "{email} に送信された6桁のコードを入力してください。",
  "account.setPassword": "パスワードを設定",
  "account.addresses": "お届け先住所",
  "account.manageAddresses": "住所を管理",
  "account.orderHistory": "注文履歴",
  "account.noOrders": "まだ注文がありません。",
  "account.invoiceFailed": "請求書の作成に失敗しました",
  "account.nameRequired": "表示名を入力してください",
  "account.profileUpdateFailed": "プロフィールを更新できませんでした",
  "account.profileUpdated": "プロフィールを更新しました",
  "account.passwordTooShort": "新しいパスワードは8文字以上で入力してください。",
  "account.passwordMismatch": "新しいパスワードが一致しません。",
  "account.passwordUpdateFailed": "パスワードを更新できませんでした",
  "account.passwordUpdated": "パスワードを更新しました",
  "account.codeSent": "{email} にコードを送信しました。",
  "account.passwordSet": "パスワードを設定しました。メールアドレスでもログインできます。",

  "addresses.title": "お届け先住所",
  "addresses.add": "住所を追加",
  "addresses.addFirst": "最初の住所を追加",
  "addresses.empty": "保存済みの住所がありません",
  "addresses.emptySub": "住所を保存しておくと、次回のご注文がスムーズになります。",
  "addresses.defaultLabel": "住所",
  "addresses.default": "デフォルト",
  "addresses.viewOnMap": "地図で確認",
  "addresses.setDefault": "デフォルトに設定",
  "addresses.edit": "編集",
  "addresses.delete": "削除",
  "addresses.editTitle": "住所を編集",
  "addresses.addTitle": "住所を追加",
  "addresses.label": "ラベル（任意）",
  "addresses.labelPlaceholder": "自宅、会社など",
  "addresses.setAsDefault": "デフォルトの配送先に設定する",
  "addresses.save": "保存",
  "addresses.saving": "保存中…",
  "addresses.saved": "住所を保存しました",
  "addresses.saveFailed": "住所を保存できませんでした",
  "addresses.updateFailed": "更新できませんでした",
  "addresses.removed": "住所を削除しました",
  "addresses.removeFailed": "削除できませんでした",
  "addresses.addressRequired": "住所を入力してください",
  "addresses.signInTitle": "ログインして住所を管理",
  "addresses.signInSub": "住所を保存しておくと、次回のご注文時に入力する手間が省けます。",

  "footer.tagline": "新鮮な野菜・果物・日用食品を毎日お届けします。",
  "footer.shop": "ショップ",
  "footer.allProducts": "すべての商品",
  "footer.catVegetables": "野菜",
  "footer.catFruits": "果物",
  "footer.catMeatSeafood": "肉・魚介類",
  "footer.customerCare": "カスタマーサポート",
  "footer.myAccount": "マイアカウント",
  "footer.orderTracking": "注文状況の確認",
  "footer.getInTouch": "お問い合わせ",
  "footer.rights": "全著作権所有。",

  "a11y.closeCart": "カートを閉じる",
  "a11y.close": "閉じる",
  "a11y.removeItem": "削除",
  "a11y.decreaseQty": "数量を減らす",
  "a11y.increaseQty": "数量を増やす",
  "a11y.toggleMenu": "メニューを切り替える",
  "a11y.switchLanguage": "言語を切り替える",
  "a11y.prevSlide": "前のスライド",
  "a11y.nextSlide": "次のスライド",
  "a11y.goToSlide": "スライド{n}へ",
} as const;

export type I18nKey = keyof typeof ja;
type Dict = Record<I18nKey, string>;

const en: Dict = {
  "root.title": "Phsar Ichiba — Fresh Market",
  "root.description": "Fresh vegetables, fruit, and everyday groceries, picked daily and delivered fast.",

  "bar.delivery": "Closed on Tuesdays. Order before 4pm (Wed–Mon) for same-day delivery.",

  "nav.searchPlaceholder": "Search fresh vegetables, fruit, and more…",
  "nav.all": "All",
  "nav.wishlist": "Wishlist",
  "nav.account": "Account",
  "nav.cart": "Cart",
  "nav.allProducts": "All products",

  "wishlist.title": "Wishlist",
  "wishlist.itemsSaved": "{count} items saved",
  "wishlist.empty": "Your wishlist is empty",
  "wishlist.emptySub": "Save items you love for later.",

  "home.shopByCategory": "Shop by category",
  "home.onSale": "On sale this week",
  "home.freshPicks": "Fresh picks",
  "home.seeAll": "See all",

  "shop.allProducts": "All products",
  "shop.resultsFor": 'Results for "{q}"',
  "shop.loading": "Loading…",
  "shop.itemCount": "{n} item(s)",
  "shop.categories": "Categories",
  "shop.noProducts": "No products found.",
  "shop.noProductsFor": 'No products found for "{q}".',
  "shop.filters": "Filters",
  "shop.clearAll": "Clear all",
  "shop.search": "Search",
  "shop.price": "Price",
  "shop.offers": "Offers",
  "shop.onSaleOnly": "On sale only",
  "shop.sort": "Sort",
  "shop.sort.featured": "Featured",
  "shop.sort.priceAsc": "Price: Low to High",
  "shop.sort.priceDesc": "Price: High to Low",
  "shop.sort.rating": "Top Rated",
  "shop.noProductsSub": "Try adjusting your filters.",
  "shop.clearFilters": "Clear filters",
  "shop.showResults": "Show {n} results",

  "product.breadcrumbShop": "Shop",
  "product.notFound": "Product not found.",
  "product.backToShop": "Back to shop",
  "product.ratings": "({n} rating(s))",
  "product.chooseSize": "Choose a size",
  "product.addToBasket": "Add to basket",
  "product.soldOut": "Sold out",
  "product.priceUnavailable": "Price unavailable",
  "product.selectSize": "Select a size",
  "product.rateThis": "Rate this product",
  "product.signInToRate": "Sign in to rate",
  "product.signIn": "Sign in",
  "product.addToCartAria": "Add {title} to cart",
  "product.fromPrice": "From {price}",

  "cart.count": "Your basket ({n})",
  "cart.empty": "Your basket is empty",
  "cart.emptySub": "Fresh vegetables and fruit are just a click away.",
  "cart.startShopping": "Start shopping",
  "cart.viewBasket": "View basket",
  "cart.title": "Your basket",
  "cart.orderSummary": "Order summary",
  "cart.subtotal": "Subtotal",
  "cart.deliveryFeeNotice": "A $1.50 delivery fee is added at checkout.",
  "cart.total": "Total",
  "cart.priceEach": "{price} each",
  "cart.proceedToCheckout": "Proceed to checkout",

  "checkout.title": "Checkout",
  "checkout.deliveryDetails": "Delivery Details",
  "checkout.savedAddresses": "Saved addresses",
  "checkout.newAddress": "+ New address",
  "checkout.fullName": "Full name",
  "checkout.email": "Email",
  "checkout.phone": "Phone",
  "checkout.phonePlaceholder": "+855 12 345 678",
  "checkout.customerNumber": "Customer number",
  "checkout.customerNumberPlaceholder": "Enter your customer number",
  "checkout.address": "Address",
  "checkout.addressPlaceholder": "123 Main St, Phnom Penh",
  "checkout.pinLocation": "Pin location",
  "checkout.locating": "Locating…",
  "checkout.pinned": "Pinned",
  "checkout.viewOnMap": "Location pinned — view on map",
  "checkout.dragPinHint": "Drag the pin or tap the map to set your exact location.",
  "checkout.city": "City",
  "checkout.saveAddress": "Save this address to my address book",
  "checkout.guestSavedOnDevice": "Your details will be remembered on this device for next time.",
  "checkout.guestSignInForMore": "Sign in to save addresses to your account",
  "checkout.fulfillmentMethod": "Fulfillment method",
  "checkout.delivery": "Delivery",
  "checkout.pickup": "Pickup at store",
  "checkout.pickupNote": "Pick up your order at our store — no delivery address needed.",
  "checkout.closedTuesdayNote": "Note: We are closed on Tuesdays (no delivery or store pickup). Orders placed on Tuesday will be delivered from Wednesday onward.",
  "checkout.today": "Today",
  "checkout.tomorrow": "Tomorrow",
  "checkout.deliveryTime": "Delivery time",
  "checkout.asap": "As soon as possible",
  "checkout.schedule": "Schedule (pre-order)",
  "checkout.pickASlot": "Please choose a delivery time.",
  "checkout.paymentMethod": "Payment Method",
  "checkout.cod": "Pay by KHQR",
  "checkout.codDesc": "Pay by KHQR when you receive your order.",
  "checkout.cashOnPickup": "Cash on Pickup",
  "checkout.cashOnPickupDesc": "Pay with cash when you pick up your order at the store.",
  "checkout.promoCode": "Promo code",
  "checkout.apply": "Apply",
  "checkout.remove": "Remove",
  "checkout.discount": "Discount",
  "checkout.shipping": "Shipping",
  "checkout.placeOrder": "Place order — {total}",
  "checkout.placingOrder": "Placing order…",
  "checkout.pastTime": "That delivery time has already passed — please pick a later time.",
  "checkout.locationUnsupported": "Location isn't supported on this device.",
  "checkout.locationDenied": "Location permission denied — you can still order with your address.",
  "checkout.locationError": "Couldn't get your location. Please try again.",
  "checkout.locationSuccess": "Location pinned — address filled in!",
  "checkout.emptyCart": "Your cart is empty",
  "checkout.continueShopping": "Continue shopping",

  "notFound.title": "Page not found",
  "notFound.sub": "The page you're looking for doesn't exist or may have moved.",
  "notFound.backHome": "Back to home",

  "thankyou.thanks": "Thank you{name}!",
  "thankyou.placed": "Your order has been placed.",
  "thankyou.emailNotice": "We'll send a confirmation to your email shortly.",
  "thankyou.contactNotice": "We'll be in touch shortly to confirm.",
  "thankyou.orderRef": "Order reference",
  "thankyou.invoice": "Download invoice",
  "thankyou.continueShopping": "Continue shopping",

  "account.welcomeBack": "Welcome back",
  "account.createAccount": "Create your account",
  "account.signInSub": "Sign in to track orders and save your favorites.",
  "account.signUpSub": "Join Phsar Ichiba for faster checkout.",
  "account.fullName": "Full name",
  "account.email": "Email",
  "account.password": "Password",
  "account.pleaseWait": "Please wait…",
  "account.signIn": "Sign in",
  "account.createAccountBtn": "Create account",
  "account.noAccount": "Don't have an account? ",
  "account.haveAccount": "Already have an account? ",
  "account.signUp": "Sign up",
  "account.signOut": "Sign out",
  "account.continueWithGoogle": "Continue with Google",
  "account.orDivider": "or",
  "account.verifyTitle": "Verify your email",
  "account.verifySub": "Enter the 6-digit code we sent to {email}.",
  "account.twoFactorTitle": "Two-factor authentication",
  "account.twoFactorSub": "Enter the 6-digit code from your authenticator app.",
  "account.twoFactorCode": "Authenticator code",
  "account.twoFactorVerifyBtn": "Verify & continue",
  "account.securityTitle": "Security",
  "account.twoFactorManageDesc": "Require an authenticator code when you sign in.",
  "account.verificationCode": "Verification code",
  "account.verifyBtn": "Verify email",
  "account.verifying": "Verifying...",
  "account.resendCode": "Resend code",
  "account.useDifferentEmail": "Use a different email",
  "account.forgotPassword": "Forgot password?",
  "account.resetTitle": "Reset your password",
  "account.resetSub": "Enter your account email and we'll send you a 6-digit code.",
  "account.sendResetCode": "Send reset code",
  "account.sending": "Sending...",
  "account.backToSignIn": "Back to sign in",
  "account.resetVerifyTitle": "Set a new password",
  "account.resetVerifySub": "Enter the 6-digit code we sent to {email} and your new password.",
  "account.newPassword": "New password",
  "account.resetBtn": "Reset password",
  "account.resetting": "Resetting...",
  "account.title": "Account",
  "account.profile": "Profile",
  "account.displayName": "Display name",
  "account.emailLocked": "Email can't be changed here yet — contact us if you need to update it.",
  "account.saving": "Saving…",
  "account.saveChanges": "Save changes",
  "account.currentPassword": "Current password",
  "account.confirmNewPassword": "Confirm new password",
  "account.passwordHint": "Use at least 8 characters.",
  "account.updating": "Updating…",
  "account.changePassword": "Change password",
  "account.googleOnlyNotice": "You sign in with Google. Add a password so you can also sign in with your email — we'll send a code to {email} to confirm it's you.",
  "account.sendCodeToSetPassword": "Send code to set a password",
  "account.enterCodeSentTo": "Enter the 6-digit code we sent to {email}.",
  "account.setPassword": "Set password",
  "account.addresses": "Delivery addresses",
  "account.manageAddresses": "Manage addresses",
  "account.orderHistory": "Order history",
  "account.noOrders": "You haven't placed any orders yet.",
  "account.invoiceFailed": "Failed to generate invoice",
  "account.nameRequired": "Name can't be empty",
  "account.profileUpdateFailed": "Couldn't update profile",
  "account.profileUpdated": "Profile updated",
  "account.passwordTooShort": "New password must be at least 8 characters.",
  "account.passwordMismatch": "New passwords don't match.",
  "account.passwordUpdateFailed": "Couldn't change password",
  "account.passwordUpdated": "Password updated",
  "account.codeSent": "We sent a code to {email}.",
  "account.passwordSet": "Password set — you can now sign in with email too.",

  "addresses.title": "My Addresses",
  "addresses.add": "Add address",
  "addresses.addFirst": "Add your first address",
  "addresses.empty": "No saved addresses yet",
  "addresses.emptySub": "Add an address once and pick it in a tap next time you check out.",
  "addresses.defaultLabel": "Address",
  "addresses.default": "Default",
  "addresses.viewOnMap": "View pinned location",
  "addresses.setDefault": "Set default",
  "addresses.edit": "Edit",
  "addresses.delete": "Delete",
  "addresses.editTitle": "Edit address",
  "addresses.addTitle": "Add address",
  "addresses.label": "Label (optional)",
  "addresses.labelPlaceholder": "Home, Office…",
  "addresses.setAsDefault": "Set as default delivery address",
  "addresses.save": "Save address",
  "addresses.saving": "Saving…",
  "addresses.saved": "Address saved",
  "addresses.saveFailed": "Couldn't save address",
  "addresses.updateFailed": "Couldn't update default",
  "addresses.removed": "Address removed",
  "addresses.removeFailed": "Couldn't remove address",
  "addresses.addressRequired": "Address is required",
  "addresses.signInTitle": "Sign in to manage addresses",
  "addresses.signInSub": "Save your delivery addresses so you don't have to re-enter them at checkout.",

  "footer.tagline": "Fresh vegetables, fruit, and everyday groceries — picked daily, delivered fast.",
  "footer.shop": "Shop",
  "footer.allProducts": "All products",
  "footer.catVegetables": "Fresh vegetables",
  "footer.catFruits": "Fresh fruits",
  "footer.catMeatSeafood": "Meat & seafood",
  "footer.customerCare": "Customer care",
  "footer.myAccount": "My account",
  "footer.orderTracking": "Order tracking",
  "footer.getInTouch": "Get in touch",
  "footer.rights": "All rights reserved.",

  "a11y.closeCart": "Close cart",
  "a11y.close": "Close",
  "a11y.removeItem": "Remove item",
  "a11y.decreaseQty": "Decrease quantity",
  "a11y.increaseQty": "Increase quantity",
  "a11y.toggleMenu": "Toggle menu",
  "a11y.switchLanguage": "Switch language",
  "a11y.prevSlide": "Previous slide",
  "a11y.nextSlide": "Next slide",
  "a11y.goToSlide": "Go to slide {n}",
};

const DICTS: Record<Locale, Dict> = { ja, en };

function interpolate(s: string, vars?: Record<string, string | number>) {
  if (!vars) return s;
  return s.replace(/\$?\{(\w+)\}/g, (_, k: string) => (vars[k] != null ? String(vars[k]) : `{${k}}`));
}

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: I18nKey, vars?: Record<string, string | number>) => string;
};

const I18nContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ja");

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale | null;
    if (saved && saved in DICTS) {
      setLocaleState(saved);
      document.documentElement.lang = saved;
    } else {
      document.documentElement.lang = "ja";
    }
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("locale", l);
    document.documentElement.lang = l;
  };

  const t = useCallback<Ctx["t"]>(
    (key, vars) => interpolate(DICTS[locale][key] ?? ja[key] ?? key, vars),
    [locale],
  );

  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
