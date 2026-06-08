(function () {
  var configuredApiBase = typeof window.PREREG_API_BASE === "string" ? window.PREREG_API_BASE : null;
  var apiBase = configuredApiBase !== null
    ? configuredApiBase
    : (window.location && window.location.protocol === "file:" ? "" : window.location.origin);
  var demoMode = !apiBase;
  var storageKey = "gt_rivals_prereg_email";
  var languageStorageKey = "gt_rivals_lang";
  var languageCodes = ["EN", "ES", "PT", "DE", "FR", "IT", "RU", "JA", "KO", "ZH"];
  var languageMeta = {
    EN: { html: "en", api: "en" },
    ES: { html: "es", api: "es" },
    PT: { html: "pt", api: "pt" },
    DE: { html: "de", api: "de" },
    FR: { html: "fr", api: "fr" },
    IT: { html: "it", api: "it" },
    RU: { html: "ru", api: "ru" },
    JA: { html: "ja", api: "ja" },
    KO: { html: "ko", api: "ko" },
    ZH: { html: "zh", api: "zh" }
  };

  var dictionary = {
    EN: {
      title: "GT Rivals - Pre-registration",
      description: "GT Rivals pre-registration: enter your email, verify it, and get launch updates.",
      navRegistration: "Pre-registration",
      seasonBadge: "Pre-launch access",
      eyebrow: "Pre-registration is open",
      heroTitle: "Take your place on the grid",
      lead: "Verify your email to receive GT Rivals launch, test, and news updates.",
      statLaunch: "<b>01</b> launch email",
      statTests: "<b>02</b> test announcements",
      statNews: "<b>03</b> pre-release news",
      kicker: "Email verification",
      formTitle: "Pre-registration",
      formSubtitle: "Enter your email and confirm it with the 6-digit code from the message.",
      stepCode: "Code",
      stepDone: "Done",
      legalHtml: 'I agree to email processing and receiving GT Rivals updates. Details: <a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>.',
      getCode: "Get code",
      sentTo: "Code sent to",
      changeEmail: "Change email",
      codeLabel: "Verification code",
      resendCode: "Resend code",
      confirmCode: "Confirm",
      successTitle: "You are on the list",
      successText: "Email verified. We will send GT Rivals launch updates and next steps.",
      doubleOptInTitle: "Check your inbox",
      doubleOptInText: "We sent a confirmation email. Open it to finish your GT Rivals pre-registration.",
      invalidEmail: "Enter a valid email.",
      acceptTerms: "Accept the terms to continue.",
      sending: "Sending...",
      sendCodeFailed: "Could not send the code. Try again.",
      enterCode: "Enter the 6-digit code.",
      checking: "Checking...",
      codeMismatch: "The code does not match. Check the message and try again.",
      verifyFailed: "Could not verify the code. Try again.",
      resending: "Sending...",
      resendOk: "Code sent again.",
      resendFailed: "Could not resend the code.",
      demoCode: "Demo mode: verification code ",
      demoNewCode: "Demo mode: new verification code "
    },
    ES: {
      title: "GT Rivals - Prerregistro",
      description: "Prerregistro de GT Rivals: introduce tu email, verificalo y recibe novedades del lanzamiento.",
      navRegistration: "Prerregistro",
      seasonBadge: "Acceso pre-lanzamiento",
      eyebrow: "Prerregistro abierto",
      heroTitle: "Toma tu lugar en la parrilla",
      lead: "Verifica tu email para recibir noticias sobre el lanzamiento, pruebas y novedades de GT Rivals.",
      statLaunch: "<b>01</b> email de lanzamiento",
      statTests: "<b>02</b> anuncios de pruebas",
      statNews: "<b>03</b> noticias previas",
      kicker: "Verificacion de email",
      formTitle: "Prerregistro",
      formSubtitle: "Introduce tu email y confirmalo con el codigo de 6 digitos del mensaje.",
      stepCode: "Codigo",
      stepDone: "Listo",
      legalHtml: 'Acepto el tratamiento de mi email y recibir novedades de GT Rivals. Detalles: <a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">Politica de privacidad</a>.',
      getCode: "Obtener codigo",
      sentTo: "Codigo enviado a",
      changeEmail: "Cambiar email",
      codeLabel: "Codigo de verificacion",
      resendCode: "Reenviar codigo",
      confirmCode: "Confirmar",
      successTitle: "Estas en la lista",
      successText: "Email verificado. Te enviaremos novedades del lanzamiento y proximos pasos de GT Rivals.",
      doubleOptInTitle: "Revisa tu inbox",
      doubleOptInText: "Enviamos un email de confirmacion. Abrelo para finalizar tu prerregistro de GT Rivals.",
      invalidEmail: "Introduce un email valido.",
      acceptTerms: "Acepta los terminos para continuar.",
      sending: "Enviando...",
      sendCodeFailed: "No se pudo enviar el codigo. Intentalo de nuevo.",
      enterCode: "Introduce el codigo de 6 digitos.",
      checking: "Comprobando...",
      codeMismatch: "El codigo no coincide. Revisa el mensaje e intentalo de nuevo.",
      verifyFailed: "No se pudo verificar el codigo. Intentalo de nuevo.",
      resending: "Enviando...",
      resendOk: "Codigo reenviado.",
      resendFailed: "No se pudo reenviar el codigo.",
      demoCode: "Demo mode: codigo de verificacion ",
      demoNewCode: "Demo mode: nuevo codigo de verificacion "
    },
    PT: {
      title: "GT Rivals - Pre-registro",
      description: "Pre-registro de GT Rivals: informe seu email, verifique-o e receba novidades do lancamento.",
      navRegistration: "Pre-registro",
      seasonBadge: "Acesso pre-lancamento",
      eyebrow: "Pre-registro aberto",
      heroTitle: "Garanta seu lugar no grid",
      lead: "Verifique seu email para receber novidades sobre lancamento, testes e noticias de GT Rivals.",
      statLaunch: "<b>01</b> email de lancamento",
      statTests: "<b>02</b> anuncios de testes",
      statNews: "<b>03</b> noticias pre-lancamento",
      kicker: "Verificacao de email",
      formTitle: "Pre-registro",
      formSubtitle: "Informe seu email e confirme com o codigo de 6 digitos da mensagem.",
      stepCode: "Codigo",
      stepDone: "Pronto",
      legalHtml: 'Concordo com o processamento do email e em receber novidades de GT Rivals. Detalhes: <a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">Politica de privacidade</a>.',
      getCode: "Receber codigo",
      sentTo: "Codigo enviado para",
      changeEmail: "Alterar email",
      codeLabel: "Codigo de verificacao",
      resendCode: "Reenviar codigo",
      confirmCode: "Confirmar",
      successTitle: "Voce esta na lista",
      successText: "Email verificado. Enviaremos novidades do lancamento e proximos passos de GT Rivals.",
      doubleOptInTitle: "Verifique sua caixa de entrada",
      doubleOptInText: "Enviamos um email de confirmacao. Abra-o para concluir seu pre-registro de GT Rivals.",
      invalidEmail: "Informe um email valido.",
      acceptTerms: "Aceite os termos para continuar.",
      sending: "Enviando...",
      sendCodeFailed: "Nao foi possivel enviar o codigo. Tente novamente.",
      enterCode: "Informe o codigo de 6 digitos.",
      checking: "Verificando...",
      codeMismatch: "O codigo nao confere. Verifique a mensagem e tente novamente.",
      verifyFailed: "Nao foi possivel verificar o codigo. Tente novamente.",
      resending: "Enviando...",
      resendOk: "Codigo reenviado.",
      resendFailed: "Nao foi possivel reenviar o codigo.",
      demoCode: "Demo mode: codigo de verificacao ",
      demoNewCode: "Demo mode: novo codigo de verificacao "
    },
    DE: {
      title: "GT Rivals - Vorregistrierung",
      description: "GT Rivals Vorregistrierung: E-Mail eingeben, verifizieren und Launch-News erhalten.",
      navRegistration: "Vorregistrierung",
      seasonBadge: "Pre-launch access",
      eyebrow: "Vorregistrierung offen",
      heroTitle: "Sichere dir deinen Startplatz",
      lead: "Verifiziere deine E-Mail, um Launch-, Test- und News-Updates zu GT Rivals zu erhalten.",
      statLaunch: "<b>01</b> Launch-E-Mail",
      statTests: "<b>02</b> Test-Ankundigungen",
      statNews: "<b>03</b> Pre-Release-News",
      kicker: "E-Mail-Verifizierung",
      formTitle: "Vorregistrierung",
      formSubtitle: "Gib deine E-Mail ein und bestatige sie mit dem 6-stelligen Code aus der Nachricht.",
      stepCode: "Code",
      stepDone: "Fertig",
      legalHtml: 'Ich stimme der Verarbeitung meiner E-Mail und dem Erhalt von GT Rivals Updates zu. Details: <a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">Datenschutzerklarung</a>.',
      getCode: "Code erhalten",
      sentTo: "Code gesendet an",
      changeEmail: "E-Mail andern",
      codeLabel: "Verifizierungscode",
      resendCode: "Code erneut senden",
      confirmCode: "Bestatigen",
      successTitle: "Du bist auf der Liste",
      successText: "E-Mail verifiziert. Wir senden dir GT Rivals Launch-Updates und nachste Schritte.",
      doubleOptInTitle: "Prufe deinen Posteingang",
      doubleOptInText: "Wir haben eine Bestatigungs-E-Mail gesendet. Offne sie, um deine GT Rivals Vorregistrierung abzuschliessen.",
      invalidEmail: "Gib eine gultige E-Mail ein.",
      acceptTerms: "Akzeptiere die Bedingungen, um fortzufahren.",
      sending: "Senden...",
      sendCodeFailed: "Code konnte nicht gesendet werden. Versuche es erneut.",
      enterCode: "Gib den 6-stelligen Code ein.",
      checking: "Prufen...",
      codeMismatch: "Der Code stimmt nicht. Prufe die Nachricht und versuche es erneut.",
      verifyFailed: "Code konnte nicht verifiziert werden. Versuche es erneut.",
      resending: "Senden...",
      resendOk: "Code erneut gesendet.",
      resendFailed: "Code konnte nicht erneut gesendet werden.",
      demoCode: "Demo mode: Verifizierungscode ",
      demoNewCode: "Demo mode: neuer Verifizierungscode "
    },
    FR: {
      title: "GT Rivals - Preinscription",
      description: "Preinscription GT Rivals : saisissez votre email, verifiez-le et recevez les actus du lancement.",
      navRegistration: "Preinscription",
      seasonBadge: "Acces pre-lancement",
      eyebrow: "Preinscription ouverte",
      heroTitle: "Prenez votre place sur la grille",
      lead: "Verifiez votre email pour recevoir les actus de lancement, de tests et les nouvelles de GT Rivals.",
      statLaunch: "<b>01</b> email de lancement",
      statTests: "<b>02</b> annonces de tests",
      statNews: "<b>03</b> actus avant sortie",
      kicker: "Verification email",
      formTitle: "Preinscription",
      formSubtitle: "Saisissez votre email et confirmez-le avec le code a 6 chiffres du message.",
      stepCode: "Code",
      stepDone: "Termine",
      legalHtml: 'J accepte le traitement de mon email et la reception des actus GT Rivals. Details : <a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">politique de confidentialite</a>.',
      getCode: "Recevoir le code",
      sentTo: "Code envoye a",
      changeEmail: "Changer email",
      codeLabel: "Code de verification",
      resendCode: "Renvoyer le code",
      confirmCode: "Confirmer",
      successTitle: "Vous etes sur la liste",
      successText: "Email verifie. Nous vous enverrons les actus de lancement et les prochaines etapes GT Rivals.",
      doubleOptInTitle: "Verifiez votre inbox",
      doubleOptInText: "Nous avons envoye un email de confirmation. Ouvrez-le pour finaliser votre preinscription GT Rivals.",
      invalidEmail: "Saisissez un email valide.",
      acceptTerms: "Acceptez les conditions pour continuer.",
      sending: "Envoi...",
      sendCodeFailed: "Impossible d envoyer le code. Reessayez.",
      enterCode: "Saisissez le code a 6 chiffres.",
      checking: "Verification...",
      codeMismatch: "Le code ne correspond pas. Verifiez le message et reessayez.",
      verifyFailed: "Impossible de verifier le code. Reessayez.",
      resending: "Envoi...",
      resendOk: "Code renvoye.",
      resendFailed: "Impossible de renvoyer le code.",
      demoCode: "Demo mode : code de verification ",
      demoNewCode: "Demo mode : nouveau code de verification "
    },
    IT: {
      title: "GT Rivals - Pre-registrazione",
      description: "Pre-registrazione GT Rivals: inserisci la tua email, verificala e ricevi aggiornamenti sul lancio.",
      navRegistration: "Pre-registrazione",
      seasonBadge: "Accesso pre-lancio",
      eyebrow: "Pre-registrazione aperta",
      heroTitle: "Prendi posto sulla griglia",
      lead: "Verifica la tua email per ricevere aggiornamenti su lancio, test e novita di GT Rivals.",
      statLaunch: "<b>01</b> email di lancio",
      statTests: "<b>02</b> annunci test",
      statNews: "<b>03</b> notizie pre-lancio",
      kicker: "Verifica email",
      formTitle: "Pre-registrazione",
      formSubtitle: "Inserisci la tua email e confermala con il codice a 6 cifre del messaggio.",
      stepCode: "Codice",
      stepDone: "Fatto",
      legalHtml: 'Accetto il trattamento della mia email e la ricezione di aggiornamenti GT Rivals. Dettagli: <a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">Informativa privacy</a>.',
      getCode: "Ottieni codice",
      sentTo: "Codice inviato a",
      changeEmail: "Cambia email",
      codeLabel: "Codice di verifica",
      resendCode: "Invia di nuovo",
      confirmCode: "Conferma",
      successTitle: "Sei nella lista",
      successText: "Email verificata. Ti invieremo aggiornamenti sul lancio e sui prossimi passi di GT Rivals.",
      doubleOptInTitle: "Controlla la inbox",
      doubleOptInText: "Abbiamo inviato una email di conferma. Aprila per completare la pre-registrazione a GT Rivals.",
      invalidEmail: "Inserisci una email valida.",
      acceptTerms: "Accetta i termini per continuare.",
      sending: "Invio...",
      sendCodeFailed: "Impossibile inviare il codice. Riprova.",
      enterCode: "Inserisci il codice a 6 cifre.",
      checking: "Verifica...",
      codeMismatch: "Il codice non corrisponde. Controlla il messaggio e riprova.",
      verifyFailed: "Impossibile verificare il codice. Riprova.",
      resending: "Invio...",
      resendOk: "Codice inviato di nuovo.",
      resendFailed: "Impossibile inviare di nuovo il codice.",
      demoCode: "Demo mode: codice di verifica ",
      demoNewCode: "Demo mode: nuovo codice di verifica "
    },
    RU: {
      title: "GT Rivals - Предрегистрация",
      description: "Предрегистрация GT Rivals: укажите email, подтвердите его и получите новости о запуске.",
      navRegistration: "Предрегистрация",
      seasonBadge: "Доступ до запуска",
      eyebrow: "Предрегистрация открыта",
      heroTitle: "Займите место на старте",
      lead: "Подтвердите email, чтобы получить уведомления о запуске, тестах и новостях GT Rivals.",
      statLaunch: "<b>01</b> письмо о запуске",
      statTests: "<b>02</b> анонсы тестов",
      statNews: "<b>03</b> новости до релиза",
      kicker: "Email verification",
      formTitle: "Предрегистрация",
      formSubtitle: "Введите email и подтвердите его 6-значным кодом из письма.",
      stepCode: "Код",
      stepDone: "Готово",
      legalHtml: 'Я согласен(на) на обработку email и получение сообщений о GT Rivals. Подробности: <a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">политика конфиденциальности</a>.',
      getCode: "Получить код",
      sentTo: "Код отправлен на",
      changeEmail: "Изменить email",
      codeLabel: "Код подтверждения",
      resendCode: "Отправить повторно",
      confirmCode: "Подтвердить",
      successTitle: "Вы в списке",
      successText: "Email подтвержден. Мы отправим новости о запуске и следующих этапах GT Rivals.",
      doubleOptInTitle: "Проверьте почту",
      doubleOptInText: "Мы отправили письмо подтверждения. Откройте его, чтобы завершить предрегистрацию GT Rivals.",
      invalidEmail: "Введите корректный email.",
      acceptTerms: "Нужно принять условия, чтобы продолжить.",
      sending: "Отправляем...",
      sendCodeFailed: "Не удалось отправить код. Попробуйте еще раз.",
      enterCode: "Введите 6-значный код.",
      checking: "Проверяем...",
      codeMismatch: "Код не совпадает. Проверьте письмо и повторите ввод.",
      verifyFailed: "Не удалось проверить код. Попробуйте еще раз.",
      resending: "Отправляем...",
      resendOk: "Код отправлен повторно.",
      resendFailed: "Не удалось отправить код повторно.",
      demoCode: "Demo mode: код подтверждения ",
      demoNewCode: "Demo mode: новый код подтверждения "
    },
    JA: {
      title: "GT Rivals - 事前登録",
      description: "GT Rivals の事前登録: メールを入力して確認し、ローンチ情報を受け取りましょう。",
      navRegistration: "事前登録",
      seasonBadge: "先行アクセス",
      eyebrow: "事前登録受付中",
      heroTitle: "スタートラインへ",
      lead: "メールを確認して、GT Rivals のローンチ、テスト、ニュースを受け取りましょう。",
      statLaunch: "<b>01</b> ローンチメール",
      statTests: "<b>02</b> テスト告知",
      statNews: "<b>03</b> リリース前ニュース",
      kicker: "メール認証",
      formTitle: "事前登録",
      formSubtitle: "メールを入力し、メッセージ内の6桁コードで確認してください。",
      stepCode: "コード",
      stepDone: "完了",
      legalHtml: 'メールの処理と GT Rivals のお知らせ受信に同意します。詳細: <a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">プライバシーポリシー</a>。',
      getCode: "コードを取得",
      sentTo: "コード送信先",
      changeEmail: "メールを変更",
      codeLabel: "確認コード",
      resendCode: "コード再送",
      confirmCode: "確認",
      successTitle: "登録完了",
      successText: "メールが確認されました。GT Rivals のローンチ情報と次のステップをお送りします。",
      doubleOptInTitle: "受信箱を確認してください",
      doubleOptInText: "確認メールを送信しました。GT Rivals の事前登録を完了するにはメールを開いてください。",
      invalidEmail: "有効なメールを入力してください。",
      acceptTerms: "続行するには同意が必要です。",
      sending: "送信中...",
      sendCodeFailed: "コードを送信できませんでした。もう一度お試しください。",
      enterCode: "6桁のコードを入力してください。",
      checking: "確認中...",
      codeMismatch: "コードが一致しません。メッセージを確認して再入力してください。",
      verifyFailed: "コードを確認できませんでした。もう一度お試しください。",
      resending: "送信中...",
      resendOk: "コードを再送しました。",
      resendFailed: "コードを再送できませんでした。",
      demoCode: "Demo mode: 確認コード ",
      demoNewCode: "Demo mode: 新しい確認コード "
    },
    KO: {
      title: "GT Rivals - 사전 등록",
      description: "GT Rivals 사전 등록: 이메일을 입력하고 인증한 뒤 출시 소식을 받아보세요.",
      navRegistration: "사전 등록",
      seasonBadge: "출시 전 액세스",
      eyebrow: "사전 등록 오픈",
      heroTitle: "출발선에 서세요",
      lead: "이메일을 인증하고 GT Rivals 출시, 테스트, 뉴스 업데이트를 받아보세요.",
      statLaunch: "<b>01</b> 출시 이메일",
      statTests: "<b>02</b> 테스트 공지",
      statNews: "<b>03</b> 출시 전 뉴스",
      kicker: "이메일 인증",
      formTitle: "사전 등록",
      formSubtitle: "이메일을 입력하고 메시지의 6자리 코드로 인증하세요.",
      stepCode: "코드",
      stepDone: "완료",
      legalHtml: '이메일 처리 및 GT Rivals 업데이트 수신에 동의합니다. 자세히: <a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">개인정보 처리방침</a>.',
      getCode: "코드 받기",
      sentTo: "코드 전송 대상",
      changeEmail: "이메일 변경",
      codeLabel: "인증 코드",
      resendCode: "코드 재전송",
      confirmCode: "확인",
      successTitle: "등록 완료",
      successText: "이메일이 인증되었습니다. GT Rivals 출시 업데이트와 다음 단계를 보내드리겠습니다.",
      doubleOptInTitle: "받은 편지함을 확인하세요",
      doubleOptInText: "확인 이메일을 보냈습니다. GT Rivals 사전 등록을 완료하려면 이메일을 열어주세요.",
      invalidEmail: "올바른 이메일을 입력하세요.",
      acceptTerms: "계속하려면 동의가 필요합니다.",
      sending: "전송 중...",
      sendCodeFailed: "코드를 보낼 수 없습니다. 다시 시도하세요.",
      enterCode: "6자리 코드를 입력하세요.",
      checking: "확인 중...",
      codeMismatch: "코드가 일치하지 않습니다. 메시지를 확인하고 다시 입력하세요.",
      verifyFailed: "코드를 확인할 수 없습니다. 다시 시도하세요.",
      resending: "전송 중...",
      resendOk: "코드를 다시 보냈습니다.",
      resendFailed: "코드를 다시 보낼 수 없습니다.",
      demoCode: "Demo mode: 인증 코드 ",
      demoNewCode: "Demo mode: 새 인증 코드 "
    },
    ZH: {
      title: "GT Rivals - 预注册",
      description: "GT Rivals 预注册：输入并验证邮箱，接收上线更新。",
      navRegistration: "预注册",
      seasonBadge: "上线前访问",
      eyebrow: "预注册已开放",
      heroTitle: "占据你的发车位",
      lead: "验证邮箱，接收 GT Rivals 上线、测试和新闻更新。",
      statLaunch: "<b>01</b> 上线邮件",
      statTests: "<b>02</b> 测试公告",
      statNews: "<b>03</b> 上线前新闻",
      kicker: "邮箱验证",
      formTitle: "预注册",
      formSubtitle: "输入邮箱，并使用邮件中的 6 位验证码完成确认。",
      stepCode: "验证码",
      stepDone: "完成",
      legalHtml: '我同意处理邮箱并接收 GT Rivals 更新。详情：<a href="https://digitalracers.com/privacy-policy" target="_blank" rel="noreferrer">隐私政策</a>。',
      getCode: "获取验证码",
      sentTo: "验证码已发送至",
      changeEmail: "更改邮箱",
      codeLabel: "验证码",
      resendCode: "重新发送",
      confirmCode: "确认",
      successTitle: "已加入名单",
      successText: "邮箱已验证。我们将发送 GT Rivals 上线更新和下一步信息。",
      doubleOptInTitle: "请检查收件箱",
      doubleOptInText: "我们已发送确认邮件。打开邮件即可完成 GT Rivals 预注册。",
      invalidEmail: "请输入有效邮箱。",
      acceptTerms: "请先同意条款。",
      sending: "发送中...",
      sendCodeFailed: "无法发送验证码，请重试。",
      enterCode: "请输入 6 位验证码。",
      checking: "验证中...",
      codeMismatch: "验证码不匹配。请检查邮件后重试。",
      verifyFailed: "无法验证验证码，请重试。",
      resending: "发送中...",
      resendOk: "验证码已重新发送。",
      resendFailed: "无法重新发送验证码。",
      demoCode: "Demo mode: 验证码 ",
      demoNewCode: "Demo mode: 新验证码 "
    }
  };

  var state = {
    email: "",
    code: "",
    challengeToken: "",
    resendTimer: 45,
    resendInterval: null
  };

  var currentLanguage = "EN";
  var emailForm = document.getElementById("email-form");
  var verifyForm = document.getElementById("verify-form");
  var successView = document.getElementById("success-view");
  var emailInput = document.getElementById("email");
  var legalInput = document.getElementById("legal");
  var codeInput = document.getElementById("verification-code");
  var emailMessage = document.getElementById("email-message");
  var verifyMessage = document.getElementById("verify-message");
  var sentEmail = document.getElementById("sent-email");
  var demoCode = document.getElementById("demo-code");
  var resendButton = document.getElementById("resend-code");
  var resendTimer = document.getElementById("resend-timer");
  var changeEmailButton = document.getElementById("change-email");
  var languageSwitcher = document.getElementById("language-switcher");
  var languageTrigger = document.getElementById("language-trigger");
  var languageCurrent = document.getElementById("language-current");
  var languageMenu = document.getElementById("language-menu");

  function getStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function setStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      return;
    }
  }

  function removeStorage(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      return;
    }
  }

  function normalizeLanguage(value) {
    var lang = String(value || "").toLowerCase();
    if (lang.indexOf("es") === 0) return "ES";
    if (lang.indexOf("pt") === 0) return "PT";
    if (lang.indexOf("de") === 0) return "DE";
    if (lang.indexOf("fr") === 0) return "FR";
    if (lang.indexOf("it") === 0) return "IT";
    if (lang.indexOf("ru") === 0) return "RU";
    if (lang.indexOf("ja") === 0) return "JA";
    if (lang.indexOf("ko") === 0) return "KO";
    if (lang.indexOf("zh") === 0) return "ZH";
    return "EN";
  }

  function detectLanguage() {
    var stored = getStorage(languageStorageKey);
    if (languageCodes.indexOf(stored) !== -1) {
      return stored;
    }

    var browserLanguages = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || "en"];

    for (var i = 0; i < browserLanguages.length; i += 1) {
      var detected = normalizeLanguage(browserLanguages[i]);
      if (languageCodes.indexOf(detected) !== -1) {
        return detected;
      }
    }

    return "EN";
  }

  function t(key) {
    return (dictionary[currentLanguage] && dictionary[currentLanguage][key]) || dictionary.EN[key] || "";
  }

  function renderResendButton() {
    var showTimer = state.resendTimer > 0 && resendButton.disabled;
    resendButton.innerHTML = t("resendCode") + (showTimer ? ' <span id="resend-timer">' + state.resendTimer + "</span>" : "");
    resendTimer = document.getElementById("resend-timer");
  }

  function applyLanguage(language) {
    currentLanguage = languageCodes.indexOf(language) !== -1 ? language : "EN";
    setStorage(languageStorageKey, currentLanguage);
    document.documentElement.lang = languageMeta[currentLanguage].html;
    document.title = t("title");

    var description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", t("description"));
    }

    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      node.textContent = t(node.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (node) {
      node.innerHTML = t(node.getAttribute("data-i18n-html"));
    });

    languageCurrent.textContent = currentLanguage;
    languageMenu.querySelectorAll("[data-lang]").forEach(function (button) {
      button.setAttribute("aria-selected", button.getAttribute("data-lang") === currentLanguage ? "true" : "false");
    });

    if (verifyForm.classList.contains("is-active")) {
      renderResendButton();
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function setMessage(node, text, kind) {
    node.textContent = text || "";
    node.classList.toggle("is-error", kind === "error");
    node.classList.toggle("is-ok", kind === "ok");
  }

  function setBusy(button, busy, labelKey) {
    if (!button) {
      return;
    }
    if (!button.dataset.defaultHtml) {
      button.dataset.defaultHtml = button.innerHTML;
    }
    button.disabled = busy;
    if (busy) {
      button.textContent = t(labelKey);
      return;
    }
    button.innerHTML = button.dataset.defaultHtml;
    applyLanguage(currentLanguage);
  }

  function generateCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  function updateSteps(activeStep) {
    document.querySelectorAll("[data-step-indicator]").forEach(function (step) {
      var name = step.getAttribute("data-step-indicator");
      var complete =
        (activeStep === "verify" && name === "email") ||
        (activeStep === "done" && (name === "email" || name === "verify"));

      step.classList.toggle("is-active", name === activeStep);
      step.classList.toggle("is-complete", complete);
    });
  }

  function showView(name) {
    emailForm.classList.toggle("is-active", name === "email");
    verifyForm.classList.toggle("is-active", name === "verify");
    successView.classList.toggle("is-active", name === "done");
    updateSteps(name);
    applyLanguage(currentLanguage);
  }

  function showSuccess(titleKey, textKey) {
    showView("done");
    var title = successView.querySelector("[data-i18n='successTitle']");
    var text = successView.querySelector("[data-i18n='successText']");
    if (title && titleKey) {
      title.textContent = t(titleKey);
    }
    if (text && textKey) {
      text.textContent = t(textKey);
    }
  }

  function startResendTimer() {
    clearInterval(state.resendInterval);
    state.resendTimer = 45;
    resendButton.disabled = true;
    renderResendButton();

    state.resendInterval = setInterval(function () {
      state.resendTimer -= 1;
      renderResendButton();

      if (state.resendTimer <= 0) {
        clearInterval(state.resendInterval);
        resendButton.disabled = false;
        renderResendButton();
      }
    }, 1000);
  }

  function endpoint(path) {
    return apiBase.replace(/\/$/, "") + path;
  }

  function postJson(path, body) {
    return fetch(endpoint(path), {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    }).then(function (response) {
      if (!response.ok) {
        throw new Error("Request failed");
      }
      return response.json().catch(function () {
        return {};
      });
    });
  }

  function sendCode(email) {
    state.email = email;

    if (demoMode) {
      state.code = generateCode();
      return Promise.resolve({
        demoCode: state.code
      });
    }

    return postJson("/pre-registration/email/send-code", {
      email: email,
      locale: languageMeta[currentLanguage].api
    });
  }

  function verifyCode(email, code) {
    if (demoMode) {
      return Promise.resolve({
        verified: code === state.code
      });
    }

    return postJson("/pre-registration/email/verify", {
      email: email,
      code: code,
      challengeToken: state.challengeToken,
      locale: languageMeta[currentLanguage].api
    });
  }

  function isVerified(result) {
    return result.verified === true || result.ok === true || result.status === "verified";
  }

  languageTrigger.addEventListener("click", function () {
    var isOpen = languageSwitcher.classList.toggle("is-open");
    languageTrigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  languageMenu.addEventListener("click", function (event) {
    var target = event.target.closest("[data-lang]");
    if (!target) {
      return;
    }
    applyLanguage(target.getAttribute("data-lang"));
    languageSwitcher.classList.remove("is-open");
    languageTrigger.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("click", function (event) {
    if (!languageSwitcher.contains(event.target)) {
      languageSwitcher.classList.remove("is-open");
      languageTrigger.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      languageSwitcher.classList.remove("is-open");
      languageTrigger.setAttribute("aria-expanded", "false");
    }
  });

  emailForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var email = emailInput.value.trim();

    if (!isValidEmail(email)) {
      setMessage(emailMessage, t("invalidEmail"), "error");
      emailInput.focus();
      return;
    }

    if (!legalInput.checked) {
      setMessage(emailMessage, t("acceptTerms"), "error");
      legalInput.focus();
      return;
    }

    setMessage(emailMessage, "", "");
    setBusy(emailForm.querySelector(".primary-btn"), true, "sending");

    sendCode(email)
      .then(function (result) {
        sentEmail.textContent = email;
        codeInput.value = "";
        state.challengeToken = result.challengeToken || "";
        setMessage(verifyMessage, "", "");

        if (result && (result.mode === "double_opt_in" || result.requiresEmailConfirmation)) {
          clearInterval(state.resendInterval);
          setStorage(storageKey, email);
          showSuccess("doubleOptInTitle", "doubleOptInText");
          return;
        }

        if (result && result.verified === true) {
          clearInterval(state.resendInterval);
          setStorage(storageKey, email);
          showSuccess("successTitle", "successText");
          return;
        }

        demoCode.textContent = demoMode ? t("demoCode") + result.demoCode : "";
        showView("verify");
        startResendTimer();
        codeInput.focus();
      })
      .catch(function () {
        setMessage(emailMessage, t("sendCodeFailed"), "error");
      })
      .finally(function () {
        setBusy(emailForm.querySelector(".primary-btn"), false);
      });
  });

  verifyForm.addEventListener("submit", function (event) {
    event.preventDefault();

    var code = codeInput.value.replace(/\D/g, "");

    if (code.length !== 6) {
      setMessage(verifyMessage, t("enterCode"), "error");
      codeInput.focus();
      return;
    }

    setBusy(verifyForm.querySelector(".primary-btn"), true, "checking");

    verifyCode(state.email, code)
      .then(function (result) {
        if (!isVerified(result)) {
          setMessage(verifyMessage, t("codeMismatch"), "error");
          return;
        }

        clearInterval(state.resendInterval);
        setMessage(verifyMessage, "", "");
        setStorage(storageKey, state.email);
        showSuccess("successTitle", "successText");
      })
      .catch(function () {
        setMessage(verifyMessage, t("verifyFailed"), "error");
      })
      .finally(function () {
        setBusy(verifyForm.querySelector(".primary-btn"), false);
      });
  });

  resendButton.addEventListener("click", function () {
    setMessage(verifyMessage, "", "");
    resendButton.disabled = true;
    resendButton.textContent = t("resending");

    sendCode(state.email)
      .then(function (result) {
        state.challengeToken = result.challengeToken || "";
        demoCode.textContent = demoMode ? t("demoNewCode") + result.demoCode : "";
        setMessage(verifyMessage, t("resendOk"), "ok");
        startResendTimer();
      })
      .catch(function () {
        setMessage(verifyMessage, t("resendFailed"), "error");
        resendButton.disabled = false;
        renderResendButton();
      });
  });

  changeEmailButton.addEventListener("click", function () {
    clearInterval(state.resendInterval);
    setMessage(emailMessage, "", "");
    setMessage(verifyMessage, "", "");
    showView("email");
    emailInput.focus();
  });

  codeInput.addEventListener("input", function () {
    codeInput.value = codeInput.value.replace(/\D/g, "").slice(0, 6);
  });

  currentLanguage = detectLanguage();
  applyLanguage(currentLanguage);

  var storedEmail = getStorage(storageKey);
  if (storedEmail) {
    state.email = storedEmail;
    showView("done");
  }
})();
