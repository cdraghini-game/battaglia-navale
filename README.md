# Battaglia navale

La battaglia navale da giocare con i telefoni, da 2 a 8: https://cdraghini-game.github.io/battaglia-navale/

1. Apri il link su TV, computer o telefono e tocca «Prepara il tavolo»: quello schermo fa da tabellone. Se è un telefono può anche giocare.
2. Gli altri inquadrano il QR e scrivono il nome. A distanza si entra con «Manda il link».
3. Ognuno schiera le navi sul telefono, poi si spara tutti insieme: il tabellone mostra i colpi uno alla volta. Vince l'ultimo a galla.

## Per chi modifica

- Tutto il gioco è in `index.html`, senza niente da compilare. Il sito si aggiorna con un push su `main`.
- **Mare:** 10×10 con cinque navi in due, 8×8 con quattro in più giocatori (`comincia`, `tipi`). Le navi non si toccano, nemmeno in diagonale (`entra1`).
- **Turni:** tutti sparano insieme, di base 3 colpi a testa (`S.col`). `fuoco` calcola il turno, `proietta` lo fa vedere sul tabellone e solo alla fine i telefoni ricevono il risultato. «Non aspettare» spara a caso per chi manca.
- **Scialuppa:** da tre giocatori in su, chi è affondato spara ancora un colpo a turno (`quanti`).
- **Dispettosa (`S.sp`):** otto sorprese nascoste nell'acqua (`SOR`, `colpo`, `balena`); gli effetti del turno dopo stanno in `S.z` e `S.nb`.
- **Segreti:** flotte e sorprese stanno in `H`, che non lascia mai il tabellone. Ogni telefono però manda la sua flotta in chiaro sul canale del tavolo: il gioco non la mostra a nessuno, ma chi sa programmare e conosce il codice potrebbe leggerla.
- **Rete:** come nella tombola, tre servizi pubblici ntfy uguali tra loro (`SRV`). Il tabellone manda ogni volta lo stato intero. A ogni turno parte un messaggio per giocatore più uno o due del tabellone: con pochi colpi a testa i turni, e quindi i messaggi, aumentano.
- **Prove** (Node e Playwright): `node prove/partita.js 1` (e `2`, `3`, `4`), indipendenti, anche insieme. Le foto vanno nella cartella `OUT`.
