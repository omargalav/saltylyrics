/* =====================================================================
   SaltyLyrics · Legal: Términos de uso, Política de privacidad,
   Almacenamiento/cookies y aviso de consentimiento.

   ► ANTES DE PUBLICAR: edita el objeto LEGAL de abajo (sobre todo `email`).
   ► Los textos están en inglés y español (el idioma lo elige la persona en Configuración).
   ► Se carga después de la tabla I18N de index.html y antes de la lógica principal.
   ===================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     DATOS QUE DEBES COMPLETAR
     ------------------------------------------------------------------ */
  const LEGAL = {
    operator: "omargalav",               // nombre o seudónimo que aparece como responsable
    email: "saltylyrics.sublease057@passinbox.com",    // correo de contacto (alias de Proton Pass que reenvía a tu buzón)
    country: "",                         // opcional: país de residencia (ej. "México"). Vacío = texto genérico
    address: "",                         // opcional: domicilio (algunas leyes de datos lo piden; ej. LFPDPPP en México)
    repoUrl: "https://github.com/omargalav/saltylyrics",                         // URL del código fuente (la AGPL §13 exige ofrecerlo). Vacío = no se muestra
    updated: "2026-11-07",               // fecha de la última revisión de estos textos (AAAA-MM-DD)
    minAge: 13                           // edad mínima (Spotify exige 13+ en la mayoría de países)
  };
  if (/REEMPLAZA/i.test(LEGAL.email)) console.warn("SaltyLyrics legal.js: configura LEGAL.email antes de publicar.");

  const CONSENT_KEY = "spicy_consent";

  /* ------------------------------------------------------------------
     Aviso de privacidad (informativo: no hay nada opcional que aceptar)
     ------------------------------------------------------------------ */
  function readConsent() {
    try { const c = JSON.parse(localStorage.getItem(CONSENT_KEY) || "null"); return c && typeof c === "object" ? c : null; }
    catch { return null; }
  }
  function writeConsent() {   // solo recuerda que viste el aviso (ya no hay nada opcional que aceptar)
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: 2, ack: true, ts: new Date().toISOString() })); } catch {}
    if (typeof hideBanner === "function") hideBanner();
  }

  /* ------------------------------------------------------------------
     Textos cortos de la interfaz (se integran en la tabla I18N de la app)
     ------------------------------------------------------------------ */
  const UI = {
    en: {
      "legal.nav": "Legal",
      "legal.title": "Legal",
      "legal.tab.terms": "Terms of Use",
      "legal.tab.privacy": "Privacy Policy",
      "legal.tab.cookies": "Cookies & storage",
      "legal.back": "Back to the app",
      "legal.credits.title": "Legal",
      "legal.credits.text": "How the app works with your data and the rules for using it.",
      "legal.updated": "Last updated: {d}",
      "consent.title": "Privacy & storage",
      "consent.text": "SaltyLyrics has no ads, no analytics and no tracking cookies. It saves your settings and your Spotify session in this browser (local storage) and connects to Spotify and to lyrics providers so the app can work. Nothing is requested from Google unless you turn on developer mode and add a Google Fonts link.",
      "consent.accept": "Got it",
      "consent.more": "Learn more",
      "data.title": "Your data on this device",
      "data.hint": "Deletes everything SaltyLyrics saved in this browser: keys, Spotify session, settings, likes and developer-mode settings. It does not remove the permission you gave in your Spotify account; for that, use “Remove access” in your Spotify account page.",
      "data.delete": "Delete my data on this device",
      "data.confirm": "This will delete all SaltyLyrics data saved in this browser (keys, session, settings, likes) and reload the app. Continue?",
      "data.spotify": "Manage apps in Spotify"
    },
    es: {
      "legal.nav": "Legal",
      "legal.title": "Legal",
      "legal.tab.terms": "Términos de uso",
      "legal.tab.privacy": "Política de privacidad",
      "legal.tab.cookies": "Cookies y almacenamiento",
      "legal.back": "Volver a la app",
      "legal.credits.title": "Legal",
      "legal.credits.text": "Cómo trata la app tus datos y las reglas para usarla.",
      "legal.updated": "Última actualización: {d}",
      "consent.title": "Privacidad y almacenamiento",
      "consent.text": "SaltyLyrics no tiene anuncios, ni analíticas, ni cookies de seguimiento. Guarda tus ajustes y tu sesión de Spotify en este navegador (almacenamiento local) y se conecta con Spotify y con proveedores de letras para poder funcionar. No se pide nada a Google a menos que actives el modo desarrollador y agregues un enlace de Google Fonts.",
      "consent.accept": "Entendido",
      "consent.more": "Más información",
      "data.title": "Tus datos en este dispositivo",
      "data.hint": "Borra todo lo que SaltyLyrics guardó en este navegador: claves, sesión de Spotify, ajustes, favoritos y opciones del modo desarrollador. No quita el permiso que diste en tu cuenta de Spotify; para eso usa «Quitar acceso» en la página de tu cuenta de Spotify.",
      "data.delete": "Borrar mis datos en este dispositivo",
      "data.confirm": "Se borrarán todos los datos de SaltyLyrics guardados en este navegador (claves, sesión, ajustes, favoritos) y se recargará la app. ¿Continuar?",
      "data.spotify": "Administrar apps en Spotify"
    }
  };
  if (typeof I18N !== "undefined") { Object.assign(I18N.en, UI.en); Object.assign(I18N.es, UI.es); }

  /* ------------------------------------------------------------------
     Documentos
     ------------------------------------------------------------------ */
  const mail = () => `<a href="mailto:${LEGAL.email}">${LEGAL.email}</a>`;
  const addr = () => (LEGAL.address ? ` (${LEGAL.address})` : "");
  const srcEn = () => (LEGAL.repoUrl ? `<a href="${LEGAL.repoUrl}" target="_blank" rel="noopener">${LEGAL.repoUrl}</a>` : "the project’s public repository");
  const srcEs = () => (LEGAL.repoUrl ? `<a href="${LEGAL.repoUrl}" target="_blank" rel="noopener">${LEGAL.repoUrl}</a>` : "el repositorio público del proyecto");
  const lawEn = () => (LEGAL.country ? `the laws of ${LEGAL.country}` : "the laws of the country where the operator lives");
  const lawEs = () => (LEGAL.country ? `las leyes de ${LEGAL.country}` : "las leyes del país donde reside el responsable");
  const ext = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

  const KEYS_EN = `
    <div class="legal-table-wrap"><table>
      <thead><tr><th>What</th><th>Why</th><th>Type</th></tr></thead>
      <tbody>
        <tr><td><code>spicy_client_id</code>, <code>spicy_lyrics_client_key</code>, <code>spicy_yt_key</code></td><td>The keys you type in Settings (Spotify Client ID, Spicy Lyrics Client Key, optional YouTube key).</td><td>Necessary</td></tr>
        <tr><td><code>spicy_access_token</code>, <code>spicy_refresh_token</code>, <code>spicy_token_expires_at</code>, <code>spicy_granted_scope</code></td><td>Keep you signed in to Spotify.</td><td>Necessary</td></tr>
        <tr><td><code>spicy_code_verifier</code>, <code>spicy_auth_state</code></td><td>One-time security values for the Spotify sign-in (PKCE); removed when it finishes.</td><td>Necessary</td></tr>
        <tr><td><code>spicy_consent</code>, <code>spicy_gfonts_ack</code></td><td>Remember that you saw the privacy notice and the Google Fonts warning.</td><td>Necessary</td></tr>
        <tr><td><code>spicy_lang</code>, <code>spicy_theme</code>, <code>spicy_custom_css</code>, <code>spicy_font</code>, <code>spicy_ui_style</code>, <code>spicy_lyrics_font</code>, <code>spicy_lyrics_renderer</code>, <code>spicy_simple_lyrics</code>, <code>spicy_lyrics_offset_ms</code>, <code>spicy_volume</code>, <code>spicy_tv_mode</code>, <code>spicy_remote_mode</code>, <code>spicy_upnext</code>, <code>spicy_service</code>, <code>spicy_dev_*</code> (incl. developer mode), <code>sidebarCollapsed</code></td><td>Language, colors, custom CSS, font link, volume, lyric timing and other interface preferences.</td><td>Preference</td></tr>
        <tr><td><code>spicy_favorite_tracks</code></td><td>The IDs of the songs you liked with ♥. They stay only in this browser.</td><td>Preference</td></tr>
        <tr><td><code>spicy_community_alt</code>, <code>spicy_lyr_alt</code></td><td>Only if you turn on the community-lyrics search: the setting, and a small cache (song IDs only, up to a week) of which edition of a song has community lyrics.</td><td>Preference</td></tr>
        <tr><td><code>spicy_reopen</code> (session storage)</td><td>A temporary flag so Settings reopens after a reload. Disappears when you close the tab.</td><td>Necessary</td></tr>
      </tbody></table></div>`;
  const KEYS_ES = `
    <div class="legal-table-wrap"><table>
      <thead><tr><th>Qué</th><th>Para qué</th><th>Tipo</th></tr></thead>
      <tbody>
        <tr><td><code>spicy_client_id</code>, <code>spicy_lyrics_client_key</code>, <code>spicy_yt_key</code></td><td>Las claves que escribes en Configuración (Client ID de Spotify, Client Key de Spicy Lyrics, clave opcional de YouTube).</td><td>Necesario</td></tr>
        <tr><td><code>spicy_access_token</code>, <code>spicy_refresh_token</code>, <code>spicy_token_expires_at</code>, <code>spicy_granted_scope</code></td><td>Mantienen tu sesión iniciada en Spotify.</td><td>Necesario</td></tr>
        <tr><td><code>spicy_code_verifier</code>, <code>spicy_auth_state</code></td><td>Valores de seguridad de un solo uso para iniciar sesión en Spotify (PKCE); se borran al terminar.</td><td>Necesario</td></tr>
        <tr><td><code>spicy_consent</code>, <code>spicy_gfonts_ack</code></td><td>Recuerdan que viste el aviso de privacidad y la advertencia de Google Fonts.</td><td>Necesario</td></tr>
        <tr><td><code>spicy_lang</code>, <code>spicy_theme</code>, <code>spicy_custom_css</code>, <code>spicy_font</code>, <code>spicy_ui_style</code>, <code>spicy_lyrics_font</code>, <code>spicy_lyrics_renderer</code>, <code>spicy_simple_lyrics</code>, <code>spicy_lyrics_offset_ms</code>, <code>spicy_volume</code>, <code>spicy_tv_mode</code>, <code>spicy_remote_mode</code>, <code>spicy_upnext</code>, <code>spicy_service</code>, <code>spicy_dev_*</code> (incluye el modo desarrollador), <code>sidebarCollapsed</code></td><td>Idioma, colores, CSS personalizado, enlace de fuente, volumen, ajuste de tiempo de la letra y otras preferencias de la interfaz.</td><td>Preferencia</td></tr>
        <tr><td><code>spicy_favorite_tracks</code></td><td>Los ID de las canciones que marcaste con ♥. Se quedan solo en este navegador.</td><td>Preferencia</td></tr>
        <tr><td><code>spicy_community_alt</code>, <code>spicy_lyr_alt</code></td><td>Solo si activas la búsqueda de letras de la comunidad: el ajuste y una caché pequeña (solo ID de canciones, hasta una semana) de qué edición de una canción tiene letra de la comunidad.</td><td>Preferencia</td></tr>
        <tr><td><code>spicy_reopen</code> (almacenamiento de sesión)</td><td>Una marca temporal para reabrir Configuración tras recargar. Desaparece al cerrar la pestaña.</td><td>Necesario</td></tr>
      </tbody></table></div>`;

  const DOCS = {
    /* ================================ ENGLISH ================================ */
    en: {
      terms: () => `
        <h4>1. Who we are and acceptance</h4>
        <p>SaltyLyrics (“the app”, “we”) is a free, independent project operated by ${LEGAL.operator}${addr()} (“the operator”). By using the app you agree to these Terms. If you do not agree, do not use it.</p>

        <h4>2. What the app is</h4>
        <p>SaltyLyrics is a web interface that shows time-synced lyrics while you play music from <b>your own</b> Spotify account. It runs in your browser: it does not host, store, copy or distribute music or lyrics, and it has no user accounts of its own. Playback, song information and covers come from Spotify; lyrics come from third-party services such as Spicy Lyrics and, in optional modes, LRCLIB.</p>

        <h4>3. Requirements</h4>
        <ul>
          <li>You must be at least ${LEGAL.minAge} years old (or the minimum age Spotify requires in your country). If you are under the age of majority where you live, you need the permission of a parent or guardian.</li>
          <li>You need your own Spotify account (playback inside the browser requires Spotify Premium) and your own credentials, such as a Spotify Client ID and a Spicy Lyrics Client Key where applicable.</li>
          <li>You must follow the terms of every service you connect, including the ${ext("https://www.spotify.com/legal/end-user-agreement/", "Spotify Terms of Use")}, the ${ext("https://developer.spotify.com/terms", "Spotify Developer Terms")} and, if you enable YouTube features, the ${ext("https://www.youtube.com/t/terms", "YouTube Terms of Service")}.</li>
        </ul>

        <h4>4. Third-party services and content</h4>
        <p>The app depends on services we do not own or control (Spotify, Spicy Lyrics, LRCLIB, YouTube and Google Fonts). They can change, limit or stop working at any time, and their own terms and privacy policies apply when you use them through the app. We do not guarantee that any song, lyric or feature will be available, complete or accurate.</p>
        <p>Lyrics are protected works that belong to their authors and rights holders. The app only displays them, as delivered by third-party providers; we do not claim any right over them.</p>

        <h4>5. Acceptable use</h4>
        <p>You agree not to:</p>
        <ul>
          <li>download, record, rip, copy, redistribute or sell music, covers or lyrics obtained through the app, or circumvent any technical protection or Spotify restriction;</li>
          <li>use the app for anything illegal, or in a way that infringes someone else’s rights;</li>
          <li>overload, scrape, reverse-engineer for abuse, or interfere with the app or with the services it connects to, or exceed their rate limits;</li>
          <li>use another person’s Spotify account, keys or access files without their permission;</li>
          <li>paste into the custom CSS or font fields anything you do not trust: you are responsible for what you load there.</li>
        </ul>

        <h4>6. Your keys and access files</h4>
        <p>Your keys and Spotify session are stored in your own browser. You are responsible for keeping them private. The “Quick access” file contains your keys and session: anyone who has it can use them, so keep it somewhere safe and do not share it.</p>

        <h4>7. Intellectual property and open source</h4>
        <p>“Spotify” is a trademark of Spotify AB; “YouTube” and “Google” are trademarks of Google LLC. This project is not affiliated with, sponsored by or endorsed by them or by Spicy Lyrics, and uses those names only to describe compatibility.</p>
        <p>The lyrics renderer derives from software licensed under the AGPL-3.0 (see the credits). The source code is available at ${srcEn()}. The AGPL license governs the code; these Terms govern your use of the hosted app.</p>

        <h4>8. Copyright complaints</h4>
        <p>If you believe something shown by the app infringes your rights, write to ${mail()} with the song, what you believe is infringing and how to reach you. We will review it and, where appropriate, stop displaying that content and/or direct you to the provider that supplies it.</p>

        <h4>9. No warranty</h4>
        <p>The app is provided “as is” and “as available”, without warranties of any kind, express or implied, including fitness for a particular purpose, uninterrupted operation or absence of errors. Developer mode features (custom CSS, custom fonts, YouTube Music, diagnostics) are experimental, can be unstable or stop working, and you use them at your own risk.</p>

        <h4>10. Limitation of liability</h4>
        <p>To the maximum extent permitted by law, the operator is not liable for indirect, incidental or consequential damages, loss of data, loss of access to third-party accounts or services, or any decision taken by Spotify or another provider (such as suspending your account or API access) arising from your use of the app. Because the app is free, any liability that cannot be excluded is limited to the amount you paid for it (zero). Nothing in these Terms limits rights you have as a consumer under mandatory law or liability that cannot legally be limited.</p>

        <h4>11. Changes, suspension and termination</h4>
        <p>We may change the app, suspend it or stop offering it at any time, for example if a provider changes or withdraws its API. We may update these Terms; the date at the top shows the latest version, and continuing to use the app after a change means you accept it. We may block access to anyone who breaches these Terms.</p>

        <h4>12. Governing law</h4>
        <p>These Terms are governed by ${lawEn()}, without affecting any mandatory consumer-protection rules of the place where you live. If a provision is found unenforceable, the rest remains in force.</p>

        <h4>13. Contact</h4>
        <p>${LEGAL.operator} · ${mail()}</p>`,

      privacy: () => `
        <h4>In short</h4>
        <ul>
          <li>SaltyLyrics has <b>no server of its own that stores your data</b>, no accounts, no ads, no analytics and no tracking cookies.</li>
          <li>Your keys, Spotify session and settings are saved <b>only in your browser</b>. The operator cannot see them.</li>
          <li>To work, the app connects <b>directly from your browser</b> to Spotify and to lyrics providers. Those companies receive some data (listed below) under their own policies.</li>
          <li>You can delete everything saved on your device at any time with one button.</li>
        </ul>

        <h4>1. Who is responsible</h4>
        <p>${LEGAL.operator}${addr()} · ${mail()}. For the data that stays in your browser, you are in control; the operator does not receive it. For the data that goes to third parties, each of them is responsible under its own policy.</p>

        <h4>2. Data we do not collect</h4>
        <p>We do not ask you to register, we do not run a database of users, we do not use analytics or advertising tools, we do not build profiles and we do not sell or share personal data. The only usage information the operator could ever see is what any web host records automatically (see section 5).</p>

        <h4>3. What is saved on your device</h4>
        <p>The app uses your browser’s local storage to work and to remember your preferences. Details are in the “Cookies & storage” tab. This includes your Spotify Client ID, your Spotify session tokens, your Spicy Lyrics Client Key (and an optional YouTube key), your likes (song IDs), and interface settings. This data never leaves your browser except as described in section 4. Anyone with access to your browser profile or to an exported “Quick access” file could use your keys and session, so protect them.</p>

        <h4>4. Data sent to third parties when you use the app</h4>
        <ul>
          <li><b>Spotify</b> (when you connect and play): your browser signs in using the Spotify authorization flow (PKCE) and calls Spotify’s Web API and Web Playback SDK. The permissions requested are those needed to play music in the browser and control it: <i>streaming</i>, read and modify playback state, read the currently playing song, and read your private and collaborative playlists, plus the account details Spotify requires for web playback (email and subscription type). The app does not read, display or store your email. Spotify also receives your search queries, playback commands and technical data such as your IP address. The SDK script is loaded from Spotify when the app opens. See the ${ext("https://www.spotify.com/legal/privacy-policy/", "Spotify Privacy Policy")}.</li>
          <li><b>Spicy Lyrics</b> (to get lyrics): receives the ID of the song being played (and, if Spotify relinked the song, its original ID), your Client Key and your IP address/browser details. Only if you turn on “Look for community lyrics in other editions of the song” in Settings, the app also sends the song’s title, main artist and duration, and the IDs of other editions, to look for community lyrics. See ${ext("https://github.com/Spikerko/spicy-lyrics", "Spicy Lyrics")}.</li>
          <li><b>Discord</b> (avatars in the lyrics credits): when the lyrics come from the Spicy Lyrics community, the app shows the avatar of the people who uploaded and synced them, loaded from Discord’s image servers (cdn.discordapp.com), which receive your IP address and browser details. See the ${ext("https://discord.com/privacy", "Discord Privacy Policy")}.</li>
          <li><b>Google Fonts</b> (only in developer mode): by default the app uses your device’s own font and does not contact Google. Only if you turn on developer mode and apply a Google Fonts link in Settings, your browser connects to Google (fonts.googleapis.com and fonts.gstatic.com), which receives your IP address, browser/device details (such as user agent and language) and the requested font. The app warns you before the first time. See the ${ext("https://developers.google.com/fonts/faq/privacy", "Google Fonts privacy FAQ")}. Custom CSS (also developer mode) can load other external resources if you write it that way; that is your choice and responsibility.</li>
          <li><b>YouTube / Google and LRCLIB</b> (only if you enable the optional YouTube Music mode in developer options): YouTube’s player and Data API receive your searches, your YouTube API key and technical data, and are subject to the ${ext("https://policies.google.com/privacy", "Google Privacy Policy")}. LRCLIB receives the song title, artist, album and duration to find lyrics.</li>
        </ul>

        <h4>5. Hosting</h4>
        <p>The site is delivered by a hosting provider that, like any web server, may automatically log technical data (IP address, date, requested page, browser). We do not use these logs to identify you; they are kept by the provider under its own policy.</p>

        <h4>6. Why we process data (legal bases)</h4>
        <p>Storing your session and settings in your browser, and the connections to Spotify and lyrics providers, are necessary to provide the service you ask for. Loading Google Fonts only happens if you deliberately turn on developer mode and apply a font link, after being warned; you can undo it by resetting the font or turning developer mode off.</p>

        <h4>7. How long data is kept</h4>
        <p>Data in your browser stays until you delete it (with the button below, by clearing site data in your browser, or by disconnecting). Tokens expire according to Spotify’s rules. Third parties keep data according to their own policies.</p>

        <h4>8. Your rights</h4>
        <p>Depending on where you live (for example the EU/UK GDPR, California’s CCPA/CPRA or Mexico’s data protection law), you may have rights to access, rectify, delete, restrict, object to or port your data, and to withdraw consent. Because the operator holds no personal data about you, you can exercise the most important ones yourself: delete local data with the button on this page, turn off developer mode or reset the font, and remove the app’s permission from your Spotify account (${ext("https://www.spotify.com/account/apps/", "spotify.com/account/apps")}). For data held by Spotify, Google or other providers, contact them directly. You can also write to ${mail()} for any question, and you may complain to your local data protection authority.</p>

        <h4>9. Children</h4>
        <p>The app is not directed to children under ${LEGAL.minAge}. We do not knowingly collect their data. If you believe a child has used the app, write to ${mail()}.</p>

        <h4>10. Security</h4>
        <p>The app uses HTTPS and the PKCE sign-in flow, and never asks for your Spotify password. However, no system is 100% secure, and data kept in browser storage can be read by anything running on the same site (for example, custom CSS or a font link you add) or by someone using your device.</p>

        <h4>11. International transfers</h4>
        <p>Spotify, Google and the other providers may process data in countries other than yours. Those transfers are governed by their own policies and safeguards.</p>

        <h4>12. Changes</h4>
        <p>We may update this policy. The date at the top shows the latest version; for important changes we will show the notice again.</p>

        <h4>13. Contact</h4>
        <p>${LEGAL.operator} · ${mail()}</p>`,

      cookies: () => `
        <h4>Cookies</h4>
        <p>SaltyLyrics does <b>not set its own cookies</b> and uses no advertising, analytics or tracking cookies. It uses your browser’s <b>local storage</b> (and, for one temporary flag, session storage), which works like a cookie that never leaves your device.</p>

        <h4>What we store</h4>
        ${KEYS_EN}
        <p class="hint" style="margin-top:10px">“Necessary” items make the features you request work and do not need consent. “Preference” items remember your choices. You can delete all of them with the button below.</p>

        <h4>Third parties</h4>
        <p>Spotify’s player (loaded from Spotify when the app opens), Discord’s image servers (creator avatars in the lyrics credits), Google Fonts (only in developer mode, when you apply a font link) and the optional YouTube mode are services run by other companies. Their own scripts or servers may use cookies or similar storage under their policies; we do not control them. Check the policies linked in the Privacy Policy.</p>

        <h4>Manage your data</h4>
        <p>There are no optional cookies to accept. You can delete everything the app saved with the button below, and you can also block or delete site data from your browser’s settings. If you block storage completely, the app cannot keep you signed in.</p>`
    },

    /* ================================ ESPAÑOL ================================ */
    es: {
      terms: () => `
        <h4>1. Quiénes somos y aceptación</h4>
        <p>SaltyLyrics («la app», «nosotros») es un proyecto gratuito e independiente a cargo de ${LEGAL.operator}${addr()} («el responsable»). Al usar la app aceptas estos Términos. Si no estás de acuerdo, no la uses.</p>

        <h4>2. Qué es la app</h4>
        <p>SaltyLyrics es una interfaz web que muestra letras sincronizadas mientras reproduces música desde <b>tu propia</b> cuenta de Spotify. Funciona en tu navegador: no aloja, almacena, copia ni distribuye música ni letras, y no tiene cuentas de usuario propias. La reproducción, la información de las canciones y las portadas vienen de Spotify; las letras vienen de servicios de terceros como Spicy Lyrics y, en modos opcionales, LRCLIB.</p>

        <h4>3. Requisitos</h4>
        <ul>
          <li>Debes tener al menos ${LEGAL.minAge} años (o la edad mínima que Spotify exija en tu país). Si eres menor de edad donde vives, necesitas el permiso de tu madre, padre o tutor.</li>
          <li>Necesitas tu propia cuenta de Spotify (para reproducir dentro del navegador se requiere Spotify Premium) y tus propias credenciales, como un Client ID de Spotify y una Client Key de Spicy Lyrics cuando corresponda.</li>
          <li>Debes cumplir las condiciones de cada servicio que conectes, incluidos los ${ext("https://www.spotify.com/legal/end-user-agreement/", "Términos de uso de Spotify")}, los ${ext("https://developer.spotify.com/terms", "Términos para desarrolladores de Spotify")} y, si activas las funciones de YouTube, las ${ext("https://www.youtube.com/t/terms", "Condiciones del servicio de YouTube")}.</li>
        </ul>

        <h4>4. Servicios y contenido de terceros</h4>
        <p>La app depende de servicios que no son nuestros ni controlamos (Spotify, Spicy Lyrics, LRCLIB, YouTube y Google Fonts). Pueden cambiar, limitarse o dejar de funcionar en cualquier momento, y cuando los usas a través de la app se aplican sus propios términos y políticas de privacidad. No garantizamos que una canción, una letra o una función esté disponible, completa o sea exacta.</p>
        <p>Las letras son obras protegidas que pertenecen a sus autores y titulares de derechos. La app solo las muestra tal como las entregan proveedores externos; no reclamamos ningún derecho sobre ellas.</p>

        <h4>5. Uso aceptable</h4>
        <p>Te comprometes a no:</p>
        <ul>
          <li>descargar, grabar, extraer, copiar, redistribuir ni vender música, portadas o letras obtenidas mediante la app, ni eludir ninguna protección técnica o restricción de Spotify;</li>
          <li>usar la app para fines ilegales o de forma que infrinja derechos de otras personas;</li>
          <li>sobrecargar, extraer datos de forma masiva, aplicar ingeniería inversa con fines abusivos o interferir con la app o con los servicios a los que se conecta, ni superar sus límites de uso;</li>
          <li>usar la cuenta de Spotify, las claves o los archivos de acceso de otra persona sin su permiso;</li>
          <li>pegar en los campos de CSS personalizado o de tipografía algo de lo que no te fíes: eres responsable de lo que cargues ahí.</li>
        </ul>

        <h4>6. Tus claves y archivos de acceso</h4>
        <p>Tus claves y tu sesión de Spotify se guardan en tu propio navegador. Eres responsable de mantenerlas en privado. El archivo de «Acceso rápido» contiene tus claves y tu sesión: quien lo tenga puede usarlas, así que guárdalo en un lugar seguro y no lo compartas.</p>

        <h4>7. Propiedad intelectual y código abierto</h4>
        <p>«Spotify» es marca de Spotify AB; «YouTube» y «Google» son marcas de Google LLC. Este proyecto no está afiliado, patrocinado ni respaldado por ellas ni por Spicy Lyrics, y usa esos nombres solo para describir la compatibilidad.</p>
        <p>El renderizador de letras deriva de software con licencia AGPL-3.0 (consulta los créditos). El código fuente está disponible en ${srcEs()}. La licencia AGPL rige el código; estos Términos rigen tu uso de la app publicada.</p>

        <h4>8. Reclamaciones de derechos de autor</h4>
        <p>Si crees que algo que muestra la app infringe tus derechos, escribe a ${mail()} indicando la canción, qué consideras infractor y cómo contactarte. Lo revisaremos y, cuando corresponda, dejaremos de mostrar ese contenido o te indicaremos el proveedor que lo suministra.</p>

        <h4>9. Sin garantías</h4>
        <p>La app se ofrece «tal cual» y «según disponibilidad», sin garantías de ningún tipo, expresas o implícitas, incluida la idoneidad para un fin concreto, el funcionamiento ininterrumpido o la ausencia de errores. Las funciones del modo desarrollador (CSS personalizado, fuentes personalizadas, YouTube Music, diagnóstico) son experimentales, pueden ser inestables o dejar de funcionar, y las usas bajo tu propio riesgo.</p>

        <h4>10. Limitación de responsabilidad</h4>
        <p>En la máxima medida permitida por la ley, el responsable no responde por daños indirectos, incidentales o consecuentes, pérdida de datos, pérdida de acceso a cuentas o servicios de terceros, ni por decisiones de Spotify u otro proveedor (como suspender tu cuenta o el acceso a su API) derivadas del uso de la app. Como la app es gratuita, cualquier responsabilidad que no pueda excluirse se limita al importe que pagaste por ella (cero). Nada de estos Términos limita los derechos que tengas como consumidor según normas imperativas ni la responsabilidad que la ley no permita limitar.</p>

        <h4>11. Cambios, suspensión y terminación</h4>
        <p>Podemos modificar la app, suspenderla o dejar de ofrecerla en cualquier momento, por ejemplo si un proveedor cambia o retira su API. Podemos actualizar estos Términos; la fecha de arriba indica la versión más reciente y seguir usando la app tras un cambio implica que lo aceptas. Podemos bloquear el acceso a quien incumpla estos Términos.</p>

        <h4>12. Ley aplicable</h4>
        <p>Estos Términos se rigen por ${lawEs()}, sin afectar las normas imperativas de protección al consumidor del lugar donde vives. Si alguna disposición resulta inaplicable, el resto sigue vigente.</p>

        <h4>13. Contacto</h4>
        <p>${LEGAL.operator} · ${mail()}</p>`,

      privacy: () => `
        <h4>En resumen</h4>
        <ul>
          <li>SaltyLyrics <b>no tiene un servidor propio que guarde tus datos</b>, ni cuentas, ni anuncios, ni analíticas, ni cookies de seguimiento.</li>
          <li>Tus claves, tu sesión de Spotify y tus ajustes se guardan <b>solo en tu navegador</b>. El responsable no puede verlos.</li>
          <li>Para funcionar, la app se conecta <b>directamente desde tu navegador</b> a Spotify y a proveedores de letras. Esas empresas reciben algunos datos (abajo) según sus propias políticas.</li>
          <li>Puedes borrar todo lo guardado en tu dispositivo cuando quieras con un botón.</li>
        </ul>

        <h4>1. Responsable</h4>
        <p>${LEGAL.operator}${addr()} · ${mail()}. Sobre los datos que se quedan en tu navegador, tú tienes el control; el responsable no los recibe. Sobre los datos que van a terceros, cada uno es responsable según su propia política.</p>

        <h4>2. Datos que no recopilamos</h4>
        <p>No te pedimos registrarte, no mantenemos una base de datos de usuarios, no usamos herramientas de analítica ni publicidad, no creamos perfiles y no vendemos ni compartimos datos personales. La única información de uso que el responsable podría llegar a ver es la que cualquier servidor web registra automáticamente (ver sección 5).</p>

        <h4>3. Qué se guarda en tu dispositivo</h4>
        <p>La app usa el almacenamiento local de tu navegador para funcionar y recordar tus preferencias. Los detalles están en la pestaña «Cookies y almacenamiento». Incluye tu Client ID de Spotify, los tokens de tu sesión de Spotify, tu Client Key de Spicy Lyrics (y una clave opcional de YouTube), tus favoritos (ID de canciones) y los ajustes de la interfaz. Estos datos no salen de tu navegador salvo lo descrito en la sección 4. Quien tenga acceso a tu perfil del navegador o a un archivo de «Acceso rápido» exportado podría usar tus claves y tu sesión, así que protégelos.</p>

        <h4>4. Datos enviados a terceros cuando usas la app</h4>
        <ul>
          <li><b>Spotify</b> (al conectarte y reproducir): tu navegador inicia sesión con el flujo de autorización de Spotify (PKCE) y llama a la Web API y al Web Playback SDK de Spotify. Los permisos solicitados son los necesarios para reproducir y controlar la música en el navegador: <i>streaming</i>, leer y modificar el estado de reproducción, leer la canción actual y leer tus playlists privadas y colaborativas, además de los datos de cuenta que Spotify exige para la reproducción web (correo y tipo de suscripción). La app no lee, muestra ni guarda tu correo. Spotify también recibe tus búsquedas, tus órdenes de reproducción y datos técnicos como tu dirección IP. El script del SDK se carga desde Spotify al abrir la app. Consulta la ${ext("https://www.spotify.com/legal/privacy-policy/", "Política de privacidad de Spotify")}.</li>
          <li><b>Spicy Lyrics</b> (para obtener letras): recibe el ID de la canción que suena (y, si Spotify la re-enlazó, su ID original), tu Client Key y tu dirección IP/datos del navegador. Solo si activas «Buscar letra de la comunidad en otras ediciones de la canción» en Configuración, la app también envía el título, el artista principal y la duración de la canción, y los ID de otras ediciones, para buscar letras de la comunidad. Ver ${ext("https://github.com/Spikerko/spicy-lyrics", "Spicy Lyrics")}.</li>
          <li><b>Discord</b> (avatares en los créditos de la letra): cuando la letra viene de la comunidad de Spicy Lyrics, la app muestra el avatar de quienes la subieron y sincronizaron, cargado desde los servidores de imágenes de Discord (cdn.discordapp.com), que reciben tu dirección IP y datos del navegador. Ver la ${ext("https://discord.com/privacy", "Política de privacidad de Discord")}.</li>
          <li><b>Google Fonts</b> (solo en modo desarrollador): por defecto la app usa la fuente de tu propio dispositivo y no contacta a Google. Solo si activas el modo desarrollador y aplicas un enlace de Google Fonts en Configuración, tu navegador se conecta con Google (fonts.googleapis.com y fonts.gstatic.com), que recibe tu dirección IP, datos del navegador y dispositivo (como el user agent y el idioma) y la fuente solicitada. La app te avisa antes la primera vez. Ver las ${ext("https://developers.google.com/fonts/faq/privacy", "preguntas sobre privacidad de Google Fonts")}. El CSS personalizado (también modo desarrollador) puede cargar otros recursos externos si lo escribes así; es decisión y responsabilidad tuya.</li>
          <li><b>YouTube / Google y LRCLIB</b> (solo si activas el modo opcional de YouTube Music en opciones de desarrollador): el reproductor y la Data API de YouTube reciben tus búsquedas, tu clave de API de YouTube y datos técnicos, y se rigen por la ${ext("https://policies.google.com/privacy", "Política de privacidad de Google")}. LRCLIB recibe el título, artista, álbum y duración de la canción para buscar la letra.</li>
        </ul>

        <h4>5. Alojamiento</h4>
        <p>El sitio lo entrega un proveedor de alojamiento que, como cualquier servidor web, puede registrar automáticamente datos técnicos (dirección IP, fecha, página solicitada, navegador). No usamos esos registros para identificarte; los conserva el proveedor según su política.</p>

        <h4>6. Por qué tratamos datos (bases legales)</h4>
        <p>Guardar tu sesión y tus ajustes en tu navegador, y las conexiones a Spotify y a los proveedores de letras, son necesarios para prestar el servicio que solicitas. Cargar Google Fonts solo ocurre si activas deliberadamente el modo desarrollador y aplicas un enlace de fuente, después de recibir una advertencia; puedes deshacerlo restableciendo la fuente o desactivando el modo desarrollador.</p>

        <h4>7. Cuánto tiempo se conservan</h4>
        <p>Los datos de tu navegador permanecen hasta que los borres (con el botón de abajo, limpiando los datos del sitio en tu navegador o desconectándote). Los tokens caducan según las reglas de Spotify. Los terceros conservan datos según sus propias políticas.</p>

        <h4>8. Tus derechos</h4>
        <p>Según dónde vivas (por ejemplo el RGPD de la UE/Reino Unido, la CCPA/CPRA de California o la ley de protección de datos de México), puedes tener derecho a acceder, rectificar, cancelar/suprimir, limitar u oponerte al tratamiento, a la portabilidad y a retirar tu consentimiento. Como el responsable no guarda datos personales tuyos, puedes ejercer los más importantes tú mismo: borrar los datos locales con el botón de esta página, desactivar el modo desarrollador o restablecer la fuente y quitar el permiso de la app en tu cuenta de Spotify (${ext("https://www.spotify.com/account/apps/", "spotify.com/account/apps")}). Para los datos que tengan Spotify, Google u otros proveedores, contáctalos directamente. También puedes escribir a ${mail()} para cualquier duda y presentar una queja ante tu autoridad local de protección de datos.</p>

        <h4>9. Menores</h4>
        <p>La app no está dirigida a menores de ${LEGAL.minAge} años. No recopilamos sus datos de forma intencionada. Si crees que un menor ha usado la app, escribe a ${mail()}.</p>

        <h4>10. Seguridad</h4>
        <p>La app usa HTTPS y el flujo de inicio de sesión PKCE, y nunca te pide tu contraseña de Spotify. Aun así, ningún sistema es 100 % seguro, y los datos guardados en el navegador pueden ser leídos por cualquier código que se ejecute en el mismo sitio (por ejemplo, un CSS personalizado o un enlace de tipografía que agregues) o por alguien que use tu dispositivo.</p>

        <h4>11. Transferencias internacionales</h4>
        <p>Spotify, Google y los demás proveedores pueden tratar datos en países distintos al tuyo. Esas transferencias se rigen por sus propias políticas y garantías.</p>

        <h4>12. Cambios</h4>
        <p>Podemos actualizar esta política. La fecha de arriba indica la versión más reciente; ante cambios importantes volveremos a mostrar el aviso.</p>

        <h4>13. Contacto</h4>
        <p>${LEGAL.operator} · ${mail()}</p>`,

      cookies: () => `
        <h4>Cookies</h4>
        <p>SaltyLyrics <b>no instala cookies propias</b> y no usa cookies publicitarias, de analítica ni de seguimiento. Usa el <b>almacenamiento local</b> de tu navegador (y, para una marca temporal, el almacenamiento de sesión), que funciona como una cookie que nunca sale de tu dispositivo.</p>

        <h4>Qué guardamos</h4>
        ${KEYS_ES}
        <p class="hint" style="margin-top:10px">Lo «Necesario» hace funcionar lo que solicitas y no requiere consentimiento. Lo de «Preferencia» recuerda tus elecciones. Puedes borrar todo con el botón de abajo.</p>

        <h4>Terceros</h4>
        <p>El reproductor de Spotify (se carga desde Spotify al abrir la app), los servidores de imágenes de Discord (avatares de los autores en los créditos de la letra), Google Fonts (solo en modo desarrollador, cuando aplicas un enlace de fuente) y el modo opcional de YouTube son servicios de otras empresas. Sus propios scripts o servidores pueden usar cookies o almacenamiento similar según sus políticas; no los controlamos. Revisa las políticas enlazadas en la Política de privacidad.</p>

        <h4>Gestiona tus datos</h4>
        <p>No hay cookies opcionales que aceptar. Puedes borrar todo lo que la app guardó con el botón de abajo, y también puedes bloquear o borrar los datos del sitio desde los ajustes de tu navegador. Si bloqueas por completo el almacenamiento, la app no podrá mantener tu sesión iniciada.</p>`
    }
  };

  /* ------------------------------------------------------------------
     Estilos
     ------------------------------------------------------------------ */
  const css = document.createElement("style");
  css.textContent = `
    .legal-nav-link{ display:block; width:100%; margin:0 0 10px; padding:4px 0; border:0; background:transparent;
      color:color-mix(in srgb, var(--fg) 62%, transparent); font:inherit; font-size:.68rem; text-align:center; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
    .legal-nav-link:hover, .legal-nav-link:focus-visible{ color:var(--fg); }
    .sidebar.is-collapsed .legal-nav-link{ font-size:.54rem; }
    @media (max-width:780px){ .legal-nav-link{ display:none !important; } }

    #view-legal .legal-tabs{ display:flex; flex-wrap:wrap; gap:8px; margin:0 0 18px; }
    #view-legal .legal-tabs .pill-btn{ height:auto; min-height:40px; padding:8px 18px; }
    #view-legal .panel{ max-width:820px; }
    .legal-doc h4{ margin:22px 0 8px; font-size:1rem; font-weight:700; color:var(--accent2); }
    .legal-doc h4:first-child{ margin-top:0; }
    .legal-doc p, .legal-doc li{ font-size:.9rem; line-height:1.65; color:var(--fg); max-width:none; }
    .legal-doc ul{ margin:0 0 10px; padding-left:22px; }
    .legal-doc li{ margin-bottom:6px; }
    .legal-doc a{ color:var(--accent2); }
    .legal-doc code{ font-size:.78rem; background:color-mix(in srgb, var(--fg) 10%, transparent); padding:1px 6px; border-radius:8px; }
    .legal-meta{ margin:0 0 14px; font-size:.8rem; color:color-mix(in srgb, var(--fg) 60%, transparent); }
    .legal-table-wrap{ overflow-x:auto; margin:4px 0 6px; }
    .legal-doc table{ width:100%; border-collapse:collapse; font-size:.82rem; }
    .legal-doc th, .legal-doc td{ text-align:left; vertical-align:top; padding:9px 10px; border-bottom:1px solid color-mix(in srgb, var(--fg) 14%, transparent); }
    .legal-doc th{ font-weight:600; color:color-mix(in srgb, var(--fg) 70%, transparent); }
    .legal-actions{ display:flex; flex-wrap:wrap; gap:10px; margin-top:14px; }
    .legal-status{ margin:12px 0 0; font-size:.85rem; }

    .consent-banner{
      position:fixed; left:50%; bottom:var(--gap); transform:translateX(-50%); z-index:90;
      width:min(94vw, 700px); padding:20px 24px; border-radius:28px;
      background:var(--panel-bg); color:var(--fg);
      border:1px solid color-mix(in srgb, var(--fg) 16%, transparent);
      box-shadow:0 18px 50px -12px rgba(0,0,0,.85);
    }
    .consent-banner[hidden]{ display:none; }
    .consent-banner h2{ margin:0 0 6px; font-size:1.05rem; font-weight:700; }
    .consent-banner p{ margin:0 0 14px; max-width:none; font-size:.86rem; line-height:1.55; color:var(--fg); }
    .consent-banner .consent-actions{ display:flex; flex-wrap:wrap; gap:10px; align-items:center; }
    .consent-banner .pill-btn{ height:auto; min-height:42px; padding:9px 20px; }
    .consent-banner .consent-more{ margin-left:auto; padding:0 6px; border:0; background:transparent; color:var(--accent2); font:inherit; font-size:.85rem; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
    .has-consent-banner .page{ padding-bottom:260px; }
    @media (max-width:780px){ .consent-banner{ bottom:var(--gap); padding:16px 18px; } }
  `;
  document.head.appendChild(css);

  /* ------------------------------------------------------------------
     Vista "Legal" (Términos · Privacidad · Cookies)
     ------------------------------------------------------------------ */
  const main = document.querySelector(".main-content");
  const view = document.createElement("section");
  view.className = "view page";
  view.id = "view-legal";
  view.innerHTML = `
    <h2 data-i18n="legal.title">Legal</h2>
    <div class="legal-tabs" role="tablist">
      <button class="pill-btn" type="button" role="tab" data-legal-tab="terms" data-i18n="legal.tab.terms">Terms of Use</button>
      <button class="pill-btn" type="button" role="tab" data-legal-tab="privacy" data-i18n="legal.tab.privacy">Privacy Policy</button>
      <button class="pill-btn" type="button" role="tab" data-legal-tab="cookies" data-i18n="legal.tab.cookies">Cookies &amp; storage</button>
    </div>
    <div class="panel">
      <div class="m3-card legal-doc">
        <p class="legal-meta" id="legal-updated"></p>
        <div id="legal-body"></div>
        <div id="legal-extra"></div>
      </div>
    </div>
    <div class="panel">
      <div class="legal-actions">
        <button class="pill-btn" type="button" id="legal-back" data-i18n="legal.back">Back to the app</button>
      </div>
    </div>`;
  if (main) main.appendChild(view);

  const extraCookies = () => dataBlock();
  const dataBlock = () => `
    <h4 style="margin-top:26px">${tx("data.title")}</h4>
    <p>${tx("data.hint")}</p>
    <div class="legal-actions">
      <button class="pill-btn solid" type="button" id="data-delete">${tx("data.delete")}</button>
      <a class="pill-btn" id="data-spotify" href="https://www.spotify.com/account/apps/" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center">${tx("data.spotify")}</a>
    </div>`;

  let currentTab = "terms";
  let previousView = "home";

  function fmtDate() {
    try { return new Intl.DateTimeFormat(LANG === "es" ? "es" : "en", { dateStyle: "long" }).format(new Date(LEGAL.updated + "T12:00:00")); }
    catch { return LEGAL.updated; }
  }
  function renderLegal() {
    const docs = DOCS[LANG] || DOCS.en;
    document.getElementById("legal-updated").textContent = tx("legal.updated", { d: fmtDate() });
    document.getElementById("legal-body").innerHTML = docs[currentTab]();
    document.getElementById("legal-extra").innerHTML =
      currentTab === "cookies" ? extraCookies() : (currentTab === "privacy" ? dataBlock() : "");
    view.querySelectorAll("[data-legal-tab]").forEach(b => {
      const on = b.dataset.legalTab === currentTab;
      b.classList.toggle("solid", on);
      b.setAttribute("aria-selected", String(on));
    });
  }
  function openLegal(tab) {
    if (tab && DOCS.en[tab]) currentTab = tab;
    const cur = document.querySelector(".view.is-visible");
    if (cur && cur.id !== "view-legal") previousView = cur.id.replace(/^view-/, "");
    renderLegal();
    if (typeof showView === "function") showView("legal");
    view.scrollTop = 0;
  }
  window.openLegal = openLegal;

  view.addEventListener("click", e => {
    const tabBtn = e.target.closest("[data-legal-tab]");
    if (tabBtn) { currentTab = tabBtn.dataset.legalTab; renderLegal(); view.scrollTop = 0; return; }
    if (e.target.closest("#legal-back")) { if (typeof showView === "function") showView(previousView || "home"); return; }
    if (e.target.closest("#data-delete")) { deleteAllData(); }
  });

  function deleteAllData() {
    if (!confirm(tx("data.confirm"))) return;
    try {
      Object.keys(localStorage).forEach(k => { if (k.startsWith("spicy_") || k === "sidebarCollapsed") localStorage.removeItem(k); });
    } catch {}
    try { sessionStorage.clear(); } catch {}
    location.hash = "";
    location.reload();
  }

  /* ------------------------------------------------------------------
     Enlaces de acceso: barra lateral, Créditos y hash (#terms, #privacy, #cookies)
     ------------------------------------------------------------------ */
  const powered = document.querySelector(".sidebar-powered");
  if (powered) {
    const link = document.createElement("button");
    link.type = "button"; link.className = "legal-nav-link"; link.dataset.i18n = "legal.nav"; link.textContent = "Legal";
    link.addEventListener("click", () => openLegal("terms"));
    powered.insertAdjacentElement("afterend", link);
  }
  const creditsView = document.getElementById("view-credits");
  if (creditsView) {
    const p = document.createElement("div");
    p.className = "panel";
    p.innerHTML = `
      <h3 data-i18n="legal.credits.title">Legal</h3>
      <div class="m3-card">
        <p data-i18n="legal.credits.text">How the app works with your data and the rules for using it.</p>
        <div class="legal-actions" style="margin-top:6px">
          <button class="pill-btn" type="button" data-open-legal="terms" data-i18n="legal.tab.terms">Terms of Use</button>
          <button class="pill-btn" type="button" data-open-legal="privacy" data-i18n="legal.tab.privacy">Privacy Policy</button>
          <button class="pill-btn" type="button" data-open-legal="cookies" data-i18n="legal.tab.cookies">Cookies &amp; storage</button>
        </div>
      </div>`;
    creditsView.appendChild(p);
    p.addEventListener("click", e => { const b = e.target.closest("[data-open-legal]"); if (b) openLegal(b.dataset.openLegal); });
  }
  function fromHash() {
    const h = (location.hash || "").replace(/^#\/?/, "").toLowerCase();
    if (h === "terms" || h === "privacy" || h === "cookies") openLegal(h);
  }
  window.addEventListener("load", fromHash);
  window.addEventListener("hashchange", fromHash);

  /* ------------------------------------------------------------------
     Aviso de consentimiento (primera visita)
     ------------------------------------------------------------------ */
  const banner = document.createElement("div");
  banner.className = "consent-banner";
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-labelledby", "consent-title");
  banner.hidden = true;
  banner.innerHTML = `
    <h2 id="consent-title" data-i18n="consent.title">Privacy &amp; storage</h2>
    <p data-i18n="consent.text"></p>
    <div class="consent-actions">
      <button class="pill-btn solid" type="button" id="consent-accept" data-i18n="consent.accept">Got it</button>
      <button class="consent-more" type="button" id="consent-more" data-i18n="consent.more">Learn more</button>
    </div>`;
  document.body.appendChild(banner);
  function hideBanner() { banner.hidden = true; document.body.classList.remove("has-consent-banner"); }
  banner.querySelector("#consent-accept").addEventListener("click", () => { writeConsent(); hideBanner(); });
  banner.querySelector("#consent-more").addEventListener("click", () => openLegal("cookies"));
  if (!readConsent()) { banner.hidden = false; document.body.classList.add("has-consent-banner"); }

  /* Cambio de idioma: vuelve a pintar textos largos */
  if (typeof I18N_HOOKS !== "undefined") I18N_HOOKS.push(() => { if (view.classList.contains("is-visible")) renderLegal(); });
  if (typeof applyI18n === "function") applyI18n();
})();
