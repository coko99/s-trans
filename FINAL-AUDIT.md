# Završna revizija S-TRANSPORT

Datum: 3. decembar 2026.  
Projekat nije objavljen. Lozinka za pregled (1706) je i dalje uključena.

Ovaj dokument razdvaja ono što je urađeno i provereno od onoga što čeka podešavanje, podatke klijenta, pravnu proveru ili konačno odobrenje.

## 1. Izvršene izmene

- Indeksiranje je isključeno dok traje zaštićeni pregled. `robots.txt` zabranjuje sve pretraživače. Stranice šalju `noindex, nofollow`. Uključuje se tek kada se na serveru postavi `SITE_INDEXABLE=true`, i to tek posle uklanjanja lozinke.
- Dodat je pun skup bezbednosnih zaglavlja: Content-Security-Policy, a na produkciji i Strict-Transport-Security. Ostala zaglavlja su već postojala (nosniff, Referrer-Policy, zabrana ugradnje u tuđi sajt, isključene kamera, mikrofon i lokacija).
- Open Graph i Twitter/X kartice sada imaju apsolutne adrese, uključujući sliku. Canonical i hreflang vode na `https://www.s-trans.at`.
- Favicon je SVG. Apple Touch Icon (180×180) je generisan iz istog znaka.
- `vercel.json` priprema trajno preusmerenje `s-trans.at` na `https://www.s-trans.at`. Adrese na `*.vercel.app` se ne diraju.
- Strukturirani podaci: LocalBusiness i Organization, ContactPoint, WebSite, FAQPage na početnoj (pitanja su zaista na stranici), Service na stranicama usluga, BreadcrumbList na unutrašnjim stranicama. Nema ocena, recenzija, radnog vremena, broja vozila ni broja zaposlenih.
- Uvodna animacija je skraćena (oko 0,7 s do otkrivanja sadržaja, uklanjanje oko 1 s). Ponovni dolazak i `prefers-reduced-motion` je i dalje preskaču.
- Forma više ne može da pošalje isti upit dvaput. Prazna forma odmah pokazuje nemačke poruke o poljima, a ne poruku o odbijanju. Polja sa greškom imaju `aria-invalid`.
- Ispravljena je greška zbog koje je prijavljeni posetilac slao upit na nepostojeću adresu `/de/api/transportanfrage`. Upit sada stiže na `/api/transportanfrage`.
- Datenschutzerklärung više ne tvrdi da sajt uopšte ne koristi kolačiće. Opisuje isključivo neophodan kolačić pregleda. Baner nije dodat.
- Impressum sada nabraja i GISA broj kao stavku koja nedostaje, bez izmišljenog broja.
- Nemačke ključne reči pokrivaju tražene usluge i Beč, u meta podacima, bez ponavljanja u tekstu.
- Ispravljena je gramatička greška „ein Motorwagen“ u „einen Motorwagen“.
- Nepoznata adresa unutar sajta vraća nemačku 404 stranicu i HTTP status 404.
- `.env.example` dokumentuje `SITE_INDEXABLE`, Google Search Console token i ispravan naziv pošiljaoca. Nema lozinki ni API ključeva.
- ESLint prolazi bez upozorenja. TypeScript prolazi. Produkcijski build prolazi (80 stranica). `npm audit` posle ispravke: 0 ranjivosti. Ranjivost je bila u razvojnom paketu ESLint (`cross-spawn`), ne u sajtu koji posetilac dobija.

## 2. Fotografije

Stvarne fotografije voznog parka nisu ponovo generisane i natpisi na vozilima nisu skidani. One su već pripremljene kao WebP, sa zadržanim izgledom vozila. Hero fotografija i donja fotografija poziva na akciju nisu menjane.

Galerija ima 19 stvarnih fotografija. Na uslugama i u voznom parku stoje one koje odgovaraju naslovu. Gde nema odgovarajuće stvarne fotografije, ostaje postojeća ilustracija: kombi 3,5 t, teilladung, bočno, gornje i utovar rampom, hero, poziv na akciju i neki uvodni kadrovi. Te ilustracije nisu označene kao fotografije osoblja.

Next.js ih isporučuje kao AVIF ili WebP, u širini koja odgovara ekranu. Hero ima prioritet. Ostale slike se učitavaju odloženo. Na početnoj su proverene: 15 slika, sve imaju nemački alt, nijedna nije slomljena.

## 3. SEO

Provereno na početnoj, na nemačkom:

- jezik dokumenta: `de-AT`
- jedan H1, zatim H2 i H3
- jedinstven naslov i nemački opis
- canonical `https://www.s-trans.at/de`
- hreflang za nemački (Austrija), engleski, srpski (latinica) i x-default
- Open Graph i Twitter kartica sa apsolutnom slikom
- `noindex, nofollow` dok je pregled zatvoren

`sitemap.xml` ima 54 adrese (tri jezika, sve javne stranice i sve usluge) i jezike. Dok je lozinka uključena, `robots.txt` ne objavljuje sitemap i zabranjuje obilazak. Google zato sada ne treba da indeksira pregled. Posle objave, uz `SITE_INDEXABLE=true`, robots dozvoljava obilazak i navodi sitemap.

Favicon i Apple ikona se serviraju. Nema izmišljenog Google verifikacionog koda: token se unosi u okruženje kada klijent dobije Search Console.

## 4. Performanse

Lighthouse nije pokrenut. Zato ovde nema ocena Performance, Accessibility, Best Practices ni SEO. Ciljevi 95 / 95 / 95 / 100 ostaju ciljevi, ne izmereni rezultat.

Šta jeste izmereno:

- produkcijski build prolazi, 80 stranica, bez TypeScript greške
- slike idu kroz optimizaciju formata i veličine
- fontovi su samostalni (Geist i Instrument Serif), bez Google CSS-a
- uvod ne blokira drugi dolazak ni korisnike koji traže manje pokreta
- nema analitičkih ni marketinških skripti
- na širini 390 px sadržaj nema horizontalni preliv stranice; mobilni meni se otvara i nudi stranice, jezike, telefone, imejl i upit

Na razvojnom računaru je tokom rada javljeno da na disku nema dovoljno mesta za keš. To ne menja sajt, ali keš treba osloboditi pre sledećeg dužeg rada.

## 5. Bezbednost

Uključeno i provereno na produkcijskom serveru:

- Content-Security-Policy
- Strict-Transport-Security samo kada je okruženje produkcija (2 godine, poddomeni)
- X-Content-Type-Options: nosniff
- Referrer-Policy
- X-Frame-Options: SAMEORIGIN i `frame-ancestors 'self'`
- Permissions-Policy bez kamere, mikrofona i lokacije
- `upgrade-insecure-requests` samo u produkciji, da lokalni pregled preko običnog HTTP ne ostane bez slika

Forma: provera porekla, ograničenje 20 KB, najviše 5 upita u 15 minuta po adresi, honeypot, vremenska provera za popunjene upite, čišćenje unosa. Odgovor nikad ne sadrži trag greške. Lični podaci se ne upisuju u bazu. Ako mejl nije podešen, odgovor je 503 `mail_not_configured`, što je provereno.

U frontend kodu nema API ključeva. Lozinka pregleda ima podrazumevanu vrednost 1706 jer je pregled namerno otvoren tim kodom; na serveru je treba zadati i kroz okruženje. Javni endpointi su samo upit i ulaz. `npm audit`: 0 ranjivosti.

Ograničenje broja upita drži se u memoriji jedne instance. Na više serverless instanci nije isto što i deljeni limit. Za ovaj obim to je prihvatljivo. Redis nije dodat.

## 6. GDPR i kolačići

Sajt ne koristi Google Analytics, Meta Pixel, YouTube, eksterne fontove, marketinške skripte ni servis protiv spama koji postavlja kolačić. Mapa OpenStreetMap učitava se tek na „Karte laden“.

Jedini kolačić je `strans_preview`, posle unosa koda. HttpOnly je, traje 60 dana i ne sadrži ime ni kontakt. To je neophodan kolačić zaštićenog pregleda. `sessionStorage` pamti samo da je uvod već odigran.

Baner nije dodat. Ne bi imao šta da pita, a jednako vidljivo „odbij“ nema smisla za kolačić bez kojeg pregled ne postoji. Posle uklanjanja lozinke ni taj kolačić više ne treba. Tekst politike treba tada skratiti. Ako se kasnije uključe statistika ili marketing, baner dolazi pre tih skripti.

## 7. Pravne stranice

Impressum i Datenschutzerklärung postoje na nemačkom, engleskom i srpskom. Nemački tekst je merodavan. Stanje: decembar 2026.

Impressum već ima potvrđeno: S-TRANSPORT KG, Krottenbachstraße 106/1/3, 1190 Wien, FN 292281 a, Handelsgericht Wien, UID ATU63995047, GLN, telefone, imejlove i porodičnu tradiciju od 2007. Vidno traži, bez izmišljanja: ime komplementara, nadležni organ ako treba da stoji, GISA broj ako treba da stoji.

Datenschutzerklärung prati stvarni sajt: Vercel, logovi, forma, mejl dispečeru, nema baze, neophodan kolačić pregleda, mapa na klik, prava korisnika, Datenschutzbehörde (Barichgasse 40–42, 1030 Wien).

AGB nisu pisani. Ugovorni uslovi prevoza, odgovornost, rokovi, osiguranje, otkazivanje i naknade ne smeju da se izmisle. Ako firma ima zvanične uslove, treba ih dostaviti.

Svi pravni tekstovi su nacrt za proveru advokata i odobrenje klijenta pre objave.

## 8. Kontakt forme

Postoji jedna forma, za transport. Opšti kontakt na stranici Kontakt ide na `s-trans@hotmail.com` preko mailto linka. Transportni upit je namenjen `dispo.s-trans@hotmail.com`.

Provereno:

- prazan upit vraća nemačko obaveštenje da mejl nije poslat i traži ispravku označenih polja
- ispravan upit, dok mejl nije podešen, vraća 503 i tekst da upit nije poslat, uz direktan mejl i telefon
- uspeh se ne prikazuje ako mejl nije otišao
- Reply-To je adresa posetioca
- uz formu stoji obaveštenje i link ka Datenschutzerklärung
- dugme se zaključava dok slanje traje

Mejl i dalje ne može da ode. Nema SMTP podataka ni Resend ključa. Hotmail primaoci obično traže da se poruka šalje preko proverenog domena, uz SPF, DKIM i DMARC. To se ne može završiti iz koda.

## 9. Preostali problemi

- Javna adresa https://s-trans-seven.vercel.app i dalje prikazuje stariju verziju, pre ovog rada. Nova verzija nije slata.
- Lighthouse ocene nisu merene.
- Naslov 404 stranice u kartici browsera ostaje opšti naslov sajta. Na samoj stranici je H1 „Seite nicht gefunden“, a server vraća status 404.
- Galerija je u podnožju i na početnoj („Alle Fotos“), nije u glavnom meniju.
- Na disku razvojnog računara nema dovoljno mesta za keš alata za izradu.
- Ograničenje broja upita nije deljeno između više servera.

## 10. Potrebne konfiguracije eksternih servisa

- SMTP ili Resend, pošiljalac na proverenom domenu, SPF, DKIM i DMARC
- `MAIL_TO` ostaje `dispo.s-trans@hotmail.com` ako se ne dogovori druga adresa
- DNS za `www.s-trans.at` i preusmerenje golog domena
- `NEXT_PUBLIC_SITE_URL=https://www.s-trans.at`
- `SITE_INDEXABLE=true` tek kada lozinka siđe
- Google Search Console: token u `GOOGLE_SITE_VERIFICATION`, zatim prijava `https://www.s-trans.at/sitemap.xml`
- HTTPS radi Vercel čim domen pokazuje na projekat

## 11. Podaci koji nedostaju

Ne nedostaju naziv, adresa, firmenbuch, sud, UID, GLN, telefoni, imejlovi ni godina 2007.

Nedostaje:

- ime komplementara
- da li u impressum ulaze Gewerbebehörde i GISA, i koji su brojevi
- zvanični AGB, ako postoje
- radno vreme, samo ako treba da bude prikazano
- kako dugo se mejlovi sa upitima čuvaju u sandučetu
- potvrda da je javni domen `www.s-trans.at`
- pristup Search Console
- podaci za slanje mejla
- odobrenje pravnih tekstova
- odobrenje da lozinka siđe i da sajt postane javan
- dodatne ADR klase ili uverenja samo ako klijent želi da budu objavljeni; bez toga se ne izmišljaju

## 12. Lista pre objave

- [ ] Advokat i klijent odobrili Impressum i Datenschutz
- [ ] Uneti komplementar i, ako treba, GISA i organ
- [ ] AGB ili odluka da stranica uslova ne postoji
- [ ] Domen i HTTPS
- [ ] SPF, DKIM, DMARC i probni mejl do dispečera i do opšte adrese
- [ ] Forma pokazuje uspeh samo kada mejl stvarno ode
- [ ] Ukloniti lozinku i stranicu `/zugang` tek po odobrenju
- [ ] `SITE_INDEXABLE=true` u istom koraku
- [ ] Search Console i sitemap
- [ ] Objaviti ovu verziju, ne staru
- [ ] Posle objave skratiti pasus o kolačiću pregleda
- [ ] Pogledati Lighthouse na produkcijskom HTTPS URL-u

## Status

**Završeno i testirano.** SEO meta i `noindex` dok je pregled zatvoren, sitemap, robots, ikone, strukturirani podaci, zaglavlja, forma (validacija i iskren 503), 404 status, nemački pravni nacrt usklađen sa kolačićem, build, TypeScript, ESLint, audit paketa, mobilni meni, početna bez slomljenih slika.

**Implementirano, traži konfiguraciju.** Slanje mejla, domen, www preusmerenje, Search Console, uključivanje indeksiranja.

**Traži podatke klijenta.** Komplementar, eventualno GISA i organ, AGB ako postoje, radno vreme ako se prikazuje, rok čuvanja mejlova, potvrda domena, način slanja pošte.

**Traži pravnu proveru.** Impressum, Datenschutzerklärung i odluka o AGB. Pristupačnost je rađena prema WCAG 2.2 AA kao cilju kvaliteta. Da li austrijski zakon o pristupačnosti obavezuje ovu firmu, treba da kaže njihov savetnik: sajt je prezentacija porodičnog preduzeća, ne portal javne vlasti.

**Traži konačno odobrenje.** Uklanjanje lozinke, objava, indeksiranje. Ništa od toga nije urađeno.

## Poruka za klijenta

Poštovani,

sajt S-TRANSPORT je tehnički spremljen za pregled. Izgled, tekstovi i fotografije vozila ostaju kako su dogovoreni. Lozinka 1706 i dalje stoji, sajt još nije javan i nije prijavljen Guglu.

Da bismo mogli da ga pustimo, potrebno nam je još samo ono što mi ne smemo da pretpostavimo:

1. Ime osobe ovlašćene za zastupanje (komplementar).
2. Da li u impresumu treba da stoje nadležni organ i GISA broj. Ako da, pošaljite te podatke.
3. Ako imate zvanične opšte uslove poslovanja, pošaljite ih. Ako ih nemate, stranicu sa uslovima nećemo izmišljati.
4. Da li želite da na sajtu piše radno vreme. Ako da, koje je.
5. Koliko dugo u sandučetu čuvate poruke koje stižu preko sajta.
6. Potvrda da je adresa sajta www.s-trans.at.
7. Način slanja mejla. Forma je spremna, ali poruka još ne može da stigne dok se ne podesi slanje sa vašeg domena. Transportni upiti idu na dispo.s-trans@hotmail.com, a opšti kontakt na s-trans@hotmail.com.
8. Pristup Google Search Console za taj domen, kada domen bude povezan.
9. Da li želite da na sajtu budu navedene konkretne klase opasnog tereta ili uverenja. Ako ne, ADR ostaje opisan onako kako sada stoji: usluga postoji, bez izmišljenih klasa.
10. Kratko odobrenje teksta impresuma i politike privatnosti, po mogućstvu posle pregleda vašeg savetnika.
11. Izričito odobrenje da sklonimo lozinku i da sajt postane javan.

Naziv firme, adresa, broj u registru, sud, UID, telefoni, imejlovi i godina 2007 su već uneti i njih ne treba ponovo slati.

Kada ovo stigne, možemo da završimo impresum, proverimo da mejl stvarno odlazi i tek tada da skinemo lozinku.

Srdačan pozdrav
